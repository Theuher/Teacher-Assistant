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
      setError(err?.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h3>Register</h3>
        <form onSubmit={onSubmit} className="register-form">
          <div className="register-form-group">
            <label>First name</label>
            <input 
              value={firstName} 
              onChange={e => setFirstName(e.target.value)}
              placeholder="Enter first name"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Last name</label>
            <input 
              value={lastName} 
              onChange={e => setLastName(e.target.value)}
              placeholder="Enter last name"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Email</label>
            <input 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="register-form-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <button type="submit" className="register-button">Register</button>
          {error && <div className="register-error">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default Register;