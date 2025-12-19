import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import './style/Login.css';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      nav('/students');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Нэвтрэлт амжилтгүй');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h3>Нэвтрэх</h3>
        <form onSubmit={onSubmit} className="login-form">
          <div className="login-form-group">
            <label>Е-Мейл</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="teacher@gmail.com"
              required
            />
          </div>
          <div className="login-form-group">
            <label>Нууц үг</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Нууц үгээ оруулна уу"
              required
            />
          </div>
          <button type="submit" className="login-button">
            Нэвтрэх
          </button>
          {error && <div className="login-error">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default Login;
