import React, { useEffect, useState } from 'react';
import api from '../api';
import './style/Shared.css';

type StudentMapping = {
  studentId: string;
  studentCode?: string;
  studentName?: string;
  files?: File[];
  uploadedUrls: string[];
  uploading?: boolean;
  error?: string | null;
};

export const Evaluations: React.FC = () => {
  const [questionText, setQuestionText] = useState('');
  const [questionImageUrl, setQuestionImageUrl] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [mappings, setMappings] = useState<StudentMapping[]>([]);
  const [result, setResult] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    try {
      const s: any = await api.getStudents();
      setStudents(s || []);
      const initial: StudentMapping[] = (s || []).map((st: any) => ({
        studentId: st.id || st._id,
        studentCode: st.studentCode,
        studentName: `${st.firstName} ${st.surname}`,
        files: [],
        uploadedUrls: [],
        uploading: false,
        error: null,
      }));
      setMappings(initial);
    } catch (e) { console.error(e); }
  };
  useEffect(() => { load(); }, []);

  const onFileChange = async (studentId: string, fileList?: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    setMappings(ms => ms.map(m => m.studentId === studentId ? ({ ...m, uploading: true, error: null }) : m));

    for (const f of files) {
      try {
        const res: any = await api.uploadFile(f);
        const uploadedUrl = res?.fileUrl || res?.url || (res?.fileName ? `http://localhost:8083/api/files/${res.fileName}` : undefined) || undefined;
        setMappings(ms => ms.map(m => m.studentId === studentId ? ({ ...m, uploadedUrls: [...m.uploadedUrls, uploadedUrl], uploading: false }) : m));
      } catch (err: any) {
        console.error(err);
        setMappings(ms => ms.map(m => m.studentId === studentId ? ({ ...m, uploading: false, error: err?.response?.data?.message || 'Upload failed' }) : m));
      }
    }
  };

  const removeUploadedUrl = (studentId: string, url: string) => {
    setMappings(ms => ms.map(m => m.studentId === studentId ? ({ ...m, uploadedUrls: m.uploadedUrls.filter(u => u !== url) }) : m));
  };

  const removeAllUploads = (studentId: string) => {
    setMappings(ms => ms.map(m => m.studentId === studentId ? ({ ...m, uploadedUrls: [], files: [], error: null }) : m));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setSubmitting(true);

    if (!questionText.trim()) {
      setResult({ error: 'Question text is required' });
      setSubmitting(false);
      return;
    }

    const notebookMappings = mappings
      .filter(m => m.uploadedUrls && m.uploadedUrls.length > 0)
      .map(m => ({
        studentId: m.studentId,
        ...(m.studentCode && { studentCode: m.studentCode }),
        ...(m.studentName && { studentName: m.studentName }),
        notebookImageUrls: m.uploadedUrls.filter(url => url && url.trim() !== ''),
      }));

    if (notebookMappings.length === 0) {
      setResult({ error: 'Please upload at least one notebook image for at least one student' });
      setSubmitting(false);
      return;
    }

    // Build payload - only include questionImageUrl if it's not empty
    const payload: any = {
      questionText: questionText.trim(),
      notebookMappings,
    };

    if (questionImageUrl.trim()) {
      payload.questionImageUrl = questionImageUrl.trim();
    }

    try {
      console.log('Submitting evaluation with payload:', JSON.stringify(payload, null, 2));
      const res = await api.submitEvaluation(payload);
      setResult(res);
      // Reset form on success
      setQuestionText('');
      setQuestionImageUrl('');
    } catch (err: any) {
      console.error('Evaluation submission error:', err);
      console.error('Error response:', err?.response?.data);
      const errorMessage = err?.response?.data?.message || 
                          err?.response?.data?.error || 
                          err?.response?.data?.errors?.join?.('; ') ||
                          err?.message || 
                          'Submit failed. Please check the console for details.';
      setResult({ 
        error: errorMessage,
        details: err?.response?.data,
        status: err?.response?.status,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="content-page">
      <div className="content-card">
        <h3>Үнэлгээ</h3>
        <form onSubmit={onSubmit} className="form">
          <div className="form-group">
            <label>Асуулт</label>
            <input 
              value={questionText} 
              onChange={e => setQuestionText(e.target.value)}
              placeholder="Асуулт оруулна уу..."
              required
            />
          </div>
          <div className="form-group">
            <label>Асуултын зургийн URL (Сонголтоор)</label>
            <input
              value={questionImageUrl} 
              onChange={e => setQuestionImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              type="url"
            />
          </div>

          <div>
            <h4>Сурагчийн дэвтрийн зургийг оруулах</h4>
            {mappings.map(m => (
              <div key={m.studentId} className="evaluation-student">
                <div className="evaluation-student-header">
                  <div>
                    <span className="evaluation-student-name">{m.studentName}</span>
                    <span className="evaluation-student-code">({m.studentCode})</span>
                  </div>
                </div>
                <div className="evaluation-upload-area">
                  <input 
                    type="file" 
                    accept="image/*" 
                    multiple 
                    onChange={e => onFileChange(m.studentId, e.target.files)}
                    disabled={m.uploading}
                  />
                  {m.uploading && (
                    <div className="evaluation-upload-status uploading">Uploading...</div>
                  )}
                  {m.error && <div className="error">{m.error}</div>}
                  {m.uploadedUrls.length > 0 && (
                    <div className="evaluation-images">
                      {m.uploadedUrls.map((u, i) => (
                        <div key={u} className="evaluation-image-wrapper">
                          <img 
                            src={u} 
                            className="evaluation-image"
                            alt={`upload-${i}`} 
                          />
                          <button 
                            type="button" 
                            className="evaluation-image-remove secondary"
                            onClick={() => removeUploadedUrl(m.studentId, u)}
                          >
                            Устгах
                          </button>
                        </div>
                      ))}
                      <div className="evaluation-image-wrapper">
                        <button 
                          type="button" 
                          className="evaluation-image-remove danger"
                          onClick={() => removeAllUploads(m.studentId)}
                        >
                          Бүгдийг устгах
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button type="submit" disabled={submitting}>
            {submitting ? 'Илгээж байна...' : 'Илгээх'}
          </button>
        </form>

        {result && (
          <div style={{ marginTop: 'var(--spacing-xl)' }}>
            {result.error ? (
              <div className="error" style={{ marginBottom: 'var(--spacing-md)' }}>
                <strong>Error:</strong> {result.error}
                {result.status && <div style={{ marginTop: 'var(--spacing-xs)', fontSize: '0.875rem', opacity: 0.8 }}>
                  Status: {result.status}
                </div>}
                {result.details && (
                  <details style={{ marginTop: 'var(--spacing-sm)' }}>
                    <summary style={{ cursor: 'pointer', fontSize: '0.875rem' }}>Show details</summary>
                    <pre className="result" style={{ marginTop: 'var(--spacing-sm)' }}>
                      {JSON.stringify(result.details, null, 2)}
                    </pre>
                  </details>
                )}
              </div>
            ) : (
              <div style={{ 
                padding: 'var(--spacing-md)', 
                background: 'rgba(16, 185, 129, 0.1)', 
                border: '1px solid rgba(16, 185, 129, 0.3)', 
                borderRadius: 'var(--radius-md)',
                color: 'var(--success)'
              }}>
                <strong>Success!</strong> Evaluation submitted successfully.
                <pre className="result" style={{ marginTop: 'var(--spacing-md)' }}>
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Evaluations;