import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogIn, Mail, Lock, UserPlus, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await login(email, password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[85vh] animate-fade-in p-4 sm:p-8">
            <div className="w-full max-w-lg glass-morphism-heavy p-8 sm:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary-500/20 blur-[120px] group-hover:bg-primary-500/30 transition-all duration-1000 rounded-full"></div>
                
                <div className="text-center mb-12 relative z-10">
                    <div className="bg-primary-500 p-5 rounded-[2rem] w-fit mx-auto shadow-2xl mb-8 shadow-primary-500/40 animate-float">
                        <LogIn size={36} className="text-white" />
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter mb-3 text-gradient">Welcome Back</h1>
                    <p className="text-slate-400 font-medium">Log in to manage your conference experience</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-5 rounded-2xl flex items-center gap-4 mb-8 border border-red-500/20 animate-shake relative z-10">
                        <AlertCircle size={24} />
                        <span className="text-sm font-bold uppercase tracking-wide">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                    <div className="space-y-3 group">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Identifier</label>
                        <div className="relative">
                            <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-5 pl-14 pr-6 focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all outline-none placeholder:text-slate-700 text-lg font-medium"
                                placeholder="name@domain.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-3 group">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Secret</label>
                        <div className="relative">
                            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-5 pl-14 pr-6 focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500/40 transition-all outline-none placeholder:text-slate-700 text-lg font-medium"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full primary-gradient py-5 rounded-[1.5rem] font-black text-lg shadow-2xl shadow-primary-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-3 mt-10 tracking-widest uppercase hover:shadow-primary-500/50"
                    >
                        {loading ? 'Verifying...' : 'Authenticate'}
                    </button>
                </form>

                <div className="mt-12 text-center relative z-10 border-t border-white/5 pt-8">
                    <p className="text-slate-500 font-medium italic">
                        New explorer?{' '}
                        <Link to="/register" className="text-primary-400 font-black not-italic hover:underline underline-offset-8 decoration-primary-400/30 transition-all">
                            Create Identity
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
