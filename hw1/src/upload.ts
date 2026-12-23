import { z } from 'zod';
import { signRequestSchema, signResponseSchema, type SignResponse } from '../shared/contracts';

const uploadResult = z.object({ secure_url: z.url(), bytes: z.number().int().positive().max(5 * 1024 * 1024), format: z.enum(['jpg', 'png', 'webp']), resource_type: z.literal('image'), public_id: z.string() });
export function trustedUpload(result: unknown, signed: SignResponse) {
  const value = uploadResult.parse(result);
  const expectedId = `${signed.params.folder}/${signed.params.public_id}`;
  const url = new URL(value.secure_url);
  if (value.public_id !== expectedId || url.origin !== 'https://res.cloudinary.com' || url.search || url.hash || url.username || url.password || !new RegExp(`^/${signed.cloudName}/image/upload/v[0-9]+/${expectedId}\\.${value.format}$`).test(url.pathname)) throw new Error('Unexpected image URL');
  return value.secure_url;
}
export async function uploadFile(file: File, idToken: string, progress: (percent: number) => void, signal: AbortSignal): Promise<string> {
  const request = signRequestSchema.parse({ mimeType: file.type, size: file.size });
  const response = await fetch('/api/v2/media/sign', { method: 'POST', signal, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` }, body: JSON.stringify(request) });
  if (!response.ok) throw new Error(response.status === 401 ? 'Sign in again before uploading.' : 'Could not prepare the upload. Please try again.');
  const signed = signResponseSchema.parse(await response.json());
  if (signed.expiresAt <= Date.now() / 1000) throw new Error('Upload permission expired. Please try again.');
  if (signal.aborted) throw new DOMException('Upload cancelled', 'AbortError');
  const form = new FormData();
  form.append('file', file);
  form.append('api_key', signed.apiKey);
  form.append('signature', signed.signature);
  for (const [name, value] of Object.entries(signed.params)) form.append(name, String(value));
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const abort = () => xhr.abort();
    const cleanup = () => { signal.removeEventListener('abort', abort); xhr.upload.onprogress = null; xhr.onload = null; xhr.onerror = null; xhr.onabort = null; xhr.ontimeout = null; };
    const fail = (error: Error) => { cleanup(); reject(error); };
    xhr.open('POST', signed.uploadUrl);
    xhr.responseType = 'json'; xhr.timeout = 60000;
    xhr.upload.onprogress = event => { if (event.lengthComputable) progress(Math.min(99, Math.round(event.loaded / event.total * 100))); };
    xhr.onload = () => {
      if (xhr.status < 200 || xhr.status >= 300) { fail(new Error('The image service rejected the upload. Please try another photo.')); return; }
      try { const url = trustedUpload(xhr.response as unknown, signed); cleanup(); progress(100); resolve(url); }
      catch { fail(new Error('The image service returned an unexpected response.')); }
    };
    xhr.onerror = () => fail(new Error('Upload connection lost. Please try again.'));
    xhr.ontimeout = () => fail(new Error('Upload timed out. Please try again.'));
    xhr.onabort = () => fail(new DOMException('Upload cancelled', 'AbortError'));
    signal.addEventListener('abort', abort, { once: true });
    // Native FormData supplies its own multipart boundary; no Content-Type header.
    xhr.send(form);
  });
}
