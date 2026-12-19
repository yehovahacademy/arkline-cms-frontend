import { useRef, useState } from 'react';
import mediaService from '@/services/mediaService';

export default function MediaUploader({ onUploaded, accept = 'image/*' }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(null);
  const [error, setError] = useState('');

  const upload = async (files) => {
    setError('');
    for (const file of files) {
      try {
        setProgress(0);
        const media = await mediaService.upload(file, setProgress);
        onUploaded?.(media);
      } catch (err) {
        setError(err.message);
      }
    }
    setProgress(null);
  };

  return (
    <div
      className={`dropzone ${dragging ? 'active' : ''}`}
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); upload([...e.dataTransfer.files]); }}
    >
      <input ref={inputRef} type="file" accept={accept} multiple hidden onChange={(e) => upload([...e.target.files])} />
      {progress !== null ? <p>Uploading… {progress}%</p> : <p>Drag &amp; drop files here, or click to browse</p>}
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
