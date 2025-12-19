import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth';
import { useTheme } from '../theme';
import './NavBar.css';

export const NavBar: React.FC = () => {
  const { token, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="nav-logo">Багшийн туслах</Link>
      </div>
      <div className="nav-right">
        {token ? (
          <>
            <Link to="/students">Сурагчид</Link>
            <Link to="/upload">Файлууд</Link>
            <Link to="/questions">Асуултууд</Link>
            <Link to="/evaluations">Үнэлгээ</Link>
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <button className="link-button" onClick={handleLogout}>Гарах</button>
          </>
        ) : (
          <>
            <button 
              className="theme-toggle" 
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <Link to="/login">Нэвтрэх</Link>
            <Link to="/register">Бүртгүүлэх</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
