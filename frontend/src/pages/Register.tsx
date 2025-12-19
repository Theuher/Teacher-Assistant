import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import './style/Register.css';

export const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { register } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await register({ email, password, firstName, lastName });
      nav('/login');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Бүртгэл амжилтгүй');
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h3>Бүртгүүлэх</h3>
        <form onSubmit={onSubmit} className="register-form">
          <div className="register-form-group">
            <label>Нэр</label>
            <input 
              value={firstName} 
              onChange={e => setFirstName(e.target.value)}
              placeholder="Өөрийн нэр"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Овог</label>
            <input 
              value={lastName} 
              onChange={e => setLastName(e.target.value)}
              placeholder="Овог"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Е-Мейл</label>
            <input 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)}
              placeholder="teacher@gmail.com"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Нууц үг</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="ууц үгээ оруулна уу"
              required
            />
          </div>
          <button type="submit" className="register-button">Бүртгүүлэх</button>
          {error && <div className="register-error">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default Register;