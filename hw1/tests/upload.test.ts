import { expect, test, vi, afterEach } from 'vitest';
import { uploadFile, trustedUpload } from '../src/upload';
import type { SignResponse } from '../shared/contracts';
const signed: SignResponse = { cloudName: 'fixture', apiKey: 'public', signature: 'a'.repeat(64), uploadUrl: 'https://api.cloudinary.com/v1_1/fixture/image/upload', expiresAt: 9999999999, ttlSeconds: 3600, params: { timestamp: 100, folder: `hw1/${'a'.repeat(64)}`, public_id: '00000000-0000-4000-8000-000000000001', overwrite: 'false', allowed_formats: 'jpg,png,webp' } };
afterEach(() => vi.unstubAllGlobals());
test('invalid file rejected before signing request', async () => {
  const fetcher = vi.fn(); vi.stubGlobal('fetch', fetcher);
  await expect(uploadFile(new File(['x'], 'bad.gif', { type: 'image/gif' }), 'token', vi.fn(), new AbortController().signal)).rejects.toThrow();
  expect(fetcher).not.toHaveBeenCalled();
});
test('failed signing HTTP response is not treated as success', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 401 })));
  await expect(uploadFile(new File(['x'], 'ok.png', { type: 'image/png' }), 'token', vi.fn(), new AbortController().signal)).rejects.toThrow('Sign in again');
});
test('provider response rejects foreign host, mismatched path and oversize', () => {
  const id = `${signed.params.folder}/${signed.params.public_id}`;
  const result = { public_id: id, resource_type: 'image', format: 'jpg', bytes: 100, secure_url: `https://res.cloudinary.com/fixture/image/upload/v1/${id}.jpg` };
  expect(trustedUpload(result, signed)).toBe(result.secure_url);
  expect(() => trustedUpload({ ...result, secure_url: 'https://attacker.test/a.jpg' }, signed)).toThrow();
  expect(() => trustedUpload({ ...result, public_id: 'other' }, signed)).toThrow();
  expect(() => trustedUpload({ ...result, bytes: 6 * 1024 * 1024 }, signed)).toThrow();
});

test.each(['success', 'network', 'abort', 'provider'] as const)('XHR %s has progress and cleans up handlers', async mode => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(signed), { status: 200 })));
  const signal = new AbortController();
  const removed = vi.spyOn(signal.signal, 'removeEventListener');
  const progress = vi.fn();
  const instances: FixtureXHR[] = [];
  class FixtureXHR {
    upload: { onprogress: ((event: { lengthComputable: boolean; loaded: number; total: number }) => void) | null } = { onprogress: null };
    onload: (() => void) | null = null;
    onerror: (() => void) | null = null;
    onabort: (() => void) | null = null;
    ontimeout: (() => void) | null = null;
    status = mode === 'provider' ? 400 : 200;
    responseType = ''; timeout = 0;
    response = { public_id: `${signed.params.folder}/${signed.params.public_id}`, resource_type: 'image', format: 'jpg', bytes: 1, secure_url: `https://res.cloudinary.com/fixture/image/upload/v1/${signed.params.folder}/${signed.params.public_id}.jpg` };
    open = vi.fn();
    constructor() { instances.push(this); }
    abort() { this.onabort?.(); }
    send(body: FormData) {
      expect(body.get('file')).toBeInstanceOf(File);
      expect(body.get('signature')).toBe(signed.signature);
      queueMicrotask(() => {
        this.upload.onprogress?.({ lengthComputable: true, loaded: 1, total: 2 });
        if (mode === 'network') this.onerror?.();
        else if (mode === 'abort') signal.abort();
        else this.onload?.();
      });
    }
  }
  vi.stubGlobal('XMLHttpRequest', FixtureXHR);
  const pending = uploadFile(new File(['x'], 'photo.jpg', { type: 'image/jpeg' }), 'fixture', progress, signal.signal);
  if (mode === 'success') await expect(pending).resolves.toMatch(/^https:/);
  else await expect(pending).rejects.toThrow();
  expect(progress).toHaveBeenCalledWith(50);
  expect(instances[0]?.onload).toBeNull();
  expect(instances[0]?.upload.onprogress).toBeNull();
  expect(removed).toHaveBeenCalledWith('abort', expect.any(Function));
});
