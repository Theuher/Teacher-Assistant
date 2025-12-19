import React, { createContext, useContext, useEffect, useState } from 'react';
import api from './api';
import jwtDecode from 'jwt-decode';

type AuthContextType = {
  token: string | null;
  teacherId?: string;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: any) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [teacherId, setTeacherId] = useState<string | undefined>();

  useEffect(() => {
    api.setAuthToken(token);
    if (token) {
      try {
        const p: any = jwtDecode(token);
        setTeacherId(p?.id || p?.sub || p?.teacherId);
      } catch (e) {
        setTeacherId(undefined);
      }
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      setTeacherId(undefined);
    }
  }, [token]);

  const login = async (email: string, password: string) => {
    const res: any = await api.login({ email, password });
    setToken(res.token || res.accessToken || null);
  };
  const register = async (payload: any) => {
    await api.register(payload);
  };
  const logout = () => {
    setToken(null);
    // Clear API token
    api.setAuthToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, teacherId, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};

export default AuthContext;