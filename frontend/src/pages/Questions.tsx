import React, { useState, useEffect } from 'react';
import api from '../api';
import './style/Shared.css';

export const Questions: React.FC = () => {
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const q: any = await api.getQuestions();
      setList(q || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const params = new URLSearchParams();
    params.append('questionText', text);
    if (imageUrl) params.append('questionImageUrl', imageUrl);
    try {
      await api.createQuestion(params);
      setText(''); setImageUrl('');
      load();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="content-page">
      <div className="content-card">
        <h3>Асуултууд</h3>
        <form onSubmit={onCreate} className="form">
          <div className="form-group">
            <label>Асуулт текст</label>
            <textarea 
              value={text} 
              onChange={e => setText(e.target.value)} 
              placeholder="Асуултыг оруулна уу..."
              required
            />
          </div>
          <div className="form-group">
            <label>Зургийн URL(Сонголтоор)</label>
            <input 
              value={imageUrl} 
              onChange={e => setImageUrl(e.target.value)} 
              placeholder="https://example.com/image.jpg"
              type="url"
            />
          </div>
          <button type="submit">Асуулт  нэмэх</button>
        </form>

        <div className="list">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : list.length > 0 ? (
            <ul>
              {list.map((q:any) => (
                <li key={q.id || q._id} className="question-item">
                  <div className="question-text">{q.questionText || q.text}</div>
                  {q.questionImageUrl && (
                    <a 
                      href={q.questionImageUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="question-image-link"
                    >
                      📷 Зураг харах
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-muted text-center mt-3">No questions found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Questions;