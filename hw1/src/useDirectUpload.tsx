import { useEffect, useRef, useState } from 'react';
import { token } from './auth';
import { uploadFile } from './upload';
export function useDirectUpload() {
  const controller = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  useEffect(() => () => controller.current?.abort(), []);
  async function upload(file: File) {
    controller.current?.abort();
    const current = new AbortController(); controller.current = current;
    setBusy(true); setProgress(0); setError('');
    try { return await uploadFile(file, await token(), setProgress, current.signal); }
    catch (failure: unknown) { setError(failure instanceof Error ? failure.message : 'Could not upload photo.'); throw failure; }
    finally { if (controller.current === current) { setBusy(false); controller.current = null; } }
  }
  return { upload, busy, progress, error, cancel: () => controller.current?.abort() };
}
export function UploadStatus({ busy, progress, error, cancel }: { busy: boolean; progress: number; error: string; cancel: () => void }) {
  return <>{busy && <div className="upload-progress"><label htmlFor="upload-progress">Uploading photo · {progress}%</label><progress id="upload-progress" value={progress} max={100}/><button type="button" onClick={cancel}>Cancel upload</button></div>}{error && <p role="alert">{error}</p>}</>;
}
