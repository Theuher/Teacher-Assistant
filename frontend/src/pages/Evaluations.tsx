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
    const notebookMappings = mappings.map(m => ({
      studentId: m.studentId,
      studentCode: m.studentCode,
      studentName: m.studentName,
      notebookImageUrls: m.uploadedUrls || [],
    }));
    const payload = {
      questionText,
      questionImageUrl,
      notebookMappings,
    };
    try {
      const res = await api.submitEvaluation(payload);
      setResult(res);
    } catch (err) {
      console.error(err);
      setResult({ error: 'Submit failed' });
    }
  };

  return (
    <div className="content-page">
      <div className="content-card">
        <h3>Evaluations</h3>
        <form onSubmit={onSubmit} className="form">
          <div className="form-group">
            <label>Question Text</label>
            <input 
              value={questionText} 
              onChange={e => setQuestionText(e.target.value)}
              placeholder="Enter question text..."
              required
            />
          </div>
          <div className="form-group">
            <label>Question Image URL (Optional)</label>
            <input 
              value={questionImageUrl} 
              onChange={e => setQuestionImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              type="url"
            />
          </div>

          <div>
            <h4>Upload notebook images per student</h4>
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
                            Remove
                          </button>
                        </div>
                      ))}
                      <div className="evaluation-image-wrapper">
                        <button 
                          type="button" 
                          className="evaluation-image-remove danger"
                          onClick={() => removeAllUploads(m.studentId)}
                        >
                          Remove All
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button type="submit">Submit Evaluation</button>
        </form>

        {result && <pre className="result">{JSON.stringify(result, null, 2)}</pre>}
      </div>
    </div>
  );
};

export default Evaluations;