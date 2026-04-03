import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Sessions from './pages/Sessions';
import AdminPanel from './pages/AdminPanel';

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        
                        <Route element={<ProtectedRoute roles={['admin', 'speaker', 'attendee']} />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/sessions" element={<Sessions />} />
                        </Route>

                        <Route element={<ProtectedRoute roles={['admin']} />}>
                            <Route path="/admin" element={<AdminPanel />} />
                        </Route>

                        <Route path="*" element={<div className="text-center py-20 text-3xl font-black italic text-slate-700">404 - SPACE EXPLORATION FAILED</div>} />
                    </Routes>
                </Layout>
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;
