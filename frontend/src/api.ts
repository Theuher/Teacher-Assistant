import axios from 'axios';
import jwtDecode from 'jwt-decode';

const AUTH_BASE = 'http://localhost:8081';
const STUDENT_BASE = 'http://localhost:8082';
const FILE_BASE = 'http://localhost:8083';
const QUESTION_BASE = 'http://localhost:8084';
const EVAL_BASE = 'http://localhost:8085';

let token: string | null = null;
export function setAuthToken(t: string | null) {
  token = t;
}

function getTeacherIdFromToken(): string | undefined {
  if (!token) return undefined;
  try {
    const payload: any = jwtDecode(token);
    return payload?.id || payload?.sub || payload?.teacherId;
  } catch (e) {
    return undefined;
  }
}

function authHeaders() {
  const headers: any = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const teacherId = getTeacherIdFromToken();
  if (teacherId) headers['X-Teacher-Id'] = teacherId;
  return headers;
}

// Auth
export const register = (data: any) =>
  axios.post(`${AUTH_BASE}/api/auth/register`, data).then(r => r.data);
export const login = (data: any) =>
  axios.post(`${AUTH_BASE}/api/auth/login`, data).then(r => r.data);

// Students
export const getStudents = () =>
  axios.get(`${STUDENT_BASE}/api/students`, { headers: authHeaders() }).then(r => r.data);
export const createStudent = (data: any) =>
  axios.post(`${STUDENT_BASE}/api/students`, data, { headers: authHeaders() }).then(r => r.data);
export const deleteStudent = (id: string) =>
  axios.delete(`${STUDENT_BASE}/api/students/${id}`, { headers: authHeaders() }).then(r => r.data);

// Files
export const uploadFile = (file: File) => {
  const form = new FormData();
  form.append('file', file);
  return axios.post(`${FILE_BASE}/api/files/upload`, form, { headers: { ...authHeaders(), 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
};

// Questions
export const createQuestion = (data: URLSearchParams) =>
  axios.post(`${QUESTION_BASE}/api/questions`, data.toString(), { headers: { ...authHeaders(), 'Content-Type': 'application/x-www-form-urlencoded' } }).then(r => r.data);
export const getQuestions = () =>
  axios.get(`${QUESTION_BASE}/api/questions`, { headers: authHeaders() }).then(r => r.data);

// Evaluations
export const submitEvaluation = (data: any) => {
  const headers = {
    ...authHeaders(),
    'Content-Type': 'application/json',
  };
  return axios.post(`${EVAL_BASE}/api/evaluation`, data, { headers }).then(r => r.data);
};
export const getEvaluations = () =>
  axios.get(`${EVAL_BASE}/api/evaluation`, { headers: authHeaders() }).then(r => r.data);

export default {
  setAuthToken,
  register,
  login,
  getStudents,
  createStudent,
  deleteStudent,
  uploadFile,
  createQuestion,
  getQuestions,
  submitEvaluation,
  getEvaluations,
};