import React from 'react';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ExamPage from './pages/ExamPage.jsx';
import ResultPage from './pages/ResultPage.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
};

function Navbar() {
  const { token, logout } = useAuth();
  const nav = useNavigate();
  return (
    <div className="nav">
      <Link to="/">Home</Link>
      {token ? (
        <>
          <button className="button secondary" onClick={() => nav('/exam')}>Start Exam</button>
          <button className="button secondary" onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <div className="container">
        <div className="header">
          <h2>LeadMasters Exam</h2>
          <Navbar />
        </div>
        <Routes>
          <Route path="/" element={<div className="card"><p>Welcome! Please login or register to take the exam.</p></div>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/exam" element={<PrivateRoute><ExamPage /></PrivateRoute>} />
          <Route path="/result/:id" element={<PrivateRoute><ResultPage /></PrivateRoute>} />
        </Routes>
      </div>
    </AuthProvider>
  );
}
