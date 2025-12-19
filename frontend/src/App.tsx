import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Students from './pages/Students';
import Upload from './pages/Upload';
import Questions from './pages/Questions';
import Evaluations from './pages/Evaluations';

export function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/students" element={<Students />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/evaluations" element={<Evaluations />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;