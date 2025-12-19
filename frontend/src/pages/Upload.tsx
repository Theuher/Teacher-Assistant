import React, { useState } from 'react';
import api from '../api';
import './style/Shared.css';

export const Upload: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [uploading, setUploading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    try {
      const res = await api.uploadFile(file);
      setResult(res);
      setFile(null);
    } catch (err) {
      console.error(err);
      setResult({ error: 'Upload failed' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="content-page">
      <div className="content-card">
        <h3>File оруулах</h3>
        <form onSubmit={onSubmit} className="form">
          <div className="file-upload-area">
            <input 
              type="file" 
              onChange={e => setFile(e.target.files?.[0] ?? null)}
              disabled={uploading}
            />
            {file && (
              <div className="text-muted mt-2">Selected: {file.name}</div>
            )}
          </div>
          <button type="submit" disabled={!file || uploading}>
            {uploading ? 'оруулж байна...' : 'оруулах'}
          </button>
        </form>
        {result && (
          <pre className="result">{JSON.stringify(result, null, 2)}</pre>
        )}
      </div>
    </div>
  );
};

export default Upload;