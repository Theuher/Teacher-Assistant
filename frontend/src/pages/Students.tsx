import React, { useEffect, useState } from 'react';
import api from '../api';
import './style/Shared.css';

export const Students: React.FC = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ className: '', firstName: '', surname: '', studentCode: '', phone: '', studentNumber: '', sex: '', parentsPhoneNumber: '' });
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data: any = await api.getStudents();
      setStudents(data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    // simple client validation for required fields
    if (!form.firstName || !form.surname || !form.studentCode) {
      setError('First name, surname and student code are required');
      return;
    }
    try {
      await api.createStudent({ ...form });
      setForm({ className: '', firstName: '', surname: '', studentCode: '', phone: '', studentNumber: '', sex: '', parentsPhoneNumber: '' });
      load();
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message || err?.message || 'Create failed');
    }
  };

  const onDelete = async (id: string) => {
    if (!confirm('Delete student?')) return;
    await api.deleteStudent(id);
    load();
  };

  return (
    <div className="content-page">
      <div className="content-card">
        <h3>Students</h3>
        <form onSubmit={onCreate} className="form">
          <div className="form-row">
            <div className="form-group">
              <input placeholder="Class name" value={form.className} onChange={e => setForm(f => ({ ...f, className: e.target.value }))} />
            </div>
            <div className="form-group">
              <input placeholder="First name *" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} required />
            </div>
            <div className="form-group">
              <input placeholder="Surname *" value={form.surname} onChange={e => setForm(f => ({ ...f, surname: e.target.value }))} required />
            </div>
            <div className="form-group">
              <input placeholder="Student code *" value={form.studentCode} onChange={e => setForm(f => ({ ...f, studentCode: e.target.value }))} required />
            </div>
            <div className="form-group">
              <input placeholder="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div className="form-group">
              <input placeholder="Student number" value={form.studentNumber} onChange={e => setForm(f => ({ ...f, studentNumber: e.target.value }))} />
            </div>
            <div className="form-group">
              <input placeholder="Sex" value={form.sex} onChange={e => setForm(f => ({ ...f, sex: e.target.value }))} />
            </div>
            <div className="form-group">
              <input placeholder="Parents phone" value={form.parentsPhoneNumber} onChange={e => setForm(f => ({ ...f, parentsPhoneNumber: e.target.value }))} />
            </div>
          </div>
          <button type="submit">Create Student</button>
          {error && <div className="error">{error}</div>}
        </form>

        <div className="list">
          {loading ? (
            <div className="loading">Loading...</div>
          ) : students.length > 0 ? (
            <ul>
              {students.map(s => (
                <li key={s.id || s._id} className="student-item">
                  <div className="student-info">
                    <strong>{s.firstName} {s.surname}</strong> <span className="text-muted">({s.studentCode})</span>
                  </div>
                  <div className="student-actions">
                    <button className="danger" onClick={() => onDelete(s.id || s._id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-muted text-center mt-3">No students found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;