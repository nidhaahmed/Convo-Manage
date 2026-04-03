import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, ShieldCheck, AlertCircle } from 'lucide-react';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('attendee');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await register({ name, email, password, role });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[90vh] animate-fade-in p-4 sm:p-8 overflow-y-auto">
            <div className="w-full max-w-2xl glass-morphism-heavy p-8 sm:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary-600/10 blur-[150px] transition-all duration-1000 rounded-full group-hover:bg-primary-600/20"></div>
                
                <div className="text-center mb-12 relative z-10">
                    <div className="bg-primary-500 p-5 rounded-[2rem] w-fit mx-auto shadow-2xl mb-8 shadow-primary-500/40 animate-float">
                        <UserPlus size={36} className="text-white" />
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter mb-3 text-gradient">Secure Access</h1>
                    <p className="text-slate-400 font-medium italic">Create your professional persona on ConvoManage</p>
                </div>

                {error && (
                    <div className="bg-red-500/10 text-red-400 p-5 rounded-2xl flex items-center gap-4 mb-10 border border-red-500/20 animate-shake relative z-10">
                        <AlertCircle size={24} />
                        <span className="text-sm font-bold uppercase tracking-wide">{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3 group">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Legal Name</label>
                            <div className="relative">
                                <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-primary-500/40 transition-all outline-none text-slate-200"
                                    placeholder="John Doe"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-3 group">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Mail Box</label>
                            <div className="relative">
                                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-primary-500/40 transition-all outline-none text-slate-200"
                                    placeholder="john@example.com"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3 group">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Secret Key</label>
                            <div className="relative">
                                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-4 pl-14 pr-6 focus:ring-2 focus:ring-primary-500/40 transition-all outline-none text-slate-200"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <div className="space-y-3 group">
                            <label className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] ml-2 group-focus-within:text-primary-400 transition-colors">Platform Role</label>
                            <div className="relative">
                                <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-primary-400 transition-colors" size={20} />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full bg-slate-950/40 border border-white/5 rounded-2xl py-4 pl-14 pr-10 focus:ring-2 focus:ring-primary-500/40 transition-all outline-none appearance-none text-slate-200 font-bold italic"
                                >
                                    <option value="attendee" className="bg-slate-900">ATTENDEE</option>
                                    <option value="speaker" className="bg-slate-900">SPEAKER</option>
                                    <option value="admin" className="bg-slate-900">ADMIN</option>
                                </select>
                                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-600">
                                    ▼
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full primary-gradient py-5 rounded-[1.5rem] font-black text-lg shadow-2xl shadow-primary-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 mt-4 flex justify-center items-center gap-4 tracking-[0.2em] uppercase"
                    >
                        {loading ? 'Initializing...' : 'Establish Identity'}
                    </button>
                </form>

                <div className="mt-12 text-center relative z-10 border-t border-white/5 pt-8">
                    <p className="text-slate-500 font-medium italic">
                        Already classified?{' '}
                        <Link to="/login" className="text-primary-400 font-black not-italic hover:underline underline-offset-8 decoration-primary-400/30 transition-all">
                            Access Log
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
