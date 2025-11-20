import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import { LandingPage } from './pages/Landing';
import { AuthPage } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { CreateSingle } from './pages/CreateSingle';
import { BulkGenerate } from './pages/BulkGenerate';
import { Library } from './pages/Library';
import { api } from './services/api';
import { User } from './types';

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // In a real app, check for token in localStorage and validate with backend
        // For demo, we start unauthenticated
        setCheckingAuth(false);
      } catch (e) {
        setCheckingAuth(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (checkingAuth) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-teal-500">Loading...</div>;

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/login" element={!user ? <AuthPage type="login" onLogin={handleLogin} /> : <Navigate to="/" />} />
        <Route path="/register" element={!user ? <AuthPage type="register" onLogin={handleLogin} /> : <Navigate to="/" />} />

        {/* Protected Routes */}
        <Route path="/" element={user ? <Layout user={user} onLogout={handleLogout}><Dashboard /></Layout> : <Navigate to="/landing" />} />
        <Route path="/create" element={user ? <Layout user={user} onLogout={handleLogout}><CreateSingle /></Layout> : <Navigate to="/landing" />} />
        <Route path="/bulk" element={user ? <Layout user={user} onLogout={handleLogout}><BulkGenerate /></Layout> : <Navigate to="/landing" />} />
        <Route path="/library" element={user ? <Layout user={user} onLogout={handleLogout}><Library /></Layout> : <Navigate to="/landing" />} />
        
        {/* Default */}
        <Route path="*" element={<Navigate to={user ? "/" : "/landing"} />} />
      </Routes>
    </Router>
  );
};

export default App;