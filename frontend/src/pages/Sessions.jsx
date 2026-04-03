import React, { useState, useEffect } from 'react';
import { getSessions, registerForSession } from '../api/api';
import { useAuth } from '../context/AuthContext';
import { Search, Clock, Calendar, CheckCircle2, AlertCircle, CalendarCheck } from 'lucide-react';

const Sessions = () => {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    const { isAttendee, user } = useAuth();

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                const data = await getSessions();
                setSessions(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch sessions', error);
                setLoading(false);
            }
        };
        fetchSessions();
    }, []);

    const handleRegister = async (sessionId) => {
        if (!user) {
            setError('Please login to register for a session');
            return;
        }
        try {
            await registerForSession(sessionId);
            setMessage('Registration successful!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
            setTimeout(() => setError(''), 3000);
        }
    };

    const filteredSessions = sessions.filter(session => 
        session.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        session.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        session.speaker?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="flex justify-center items-center" style={{ minHeight: '50vh' }}>
            <div className="spinner"></div>
            <style>{`
                .spinner {
                    width: 40px; height: 40px;
                    border: 3px solid rgba(139, 92, 246, 0.1);
                    border-top-color: var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                }
                @keyframes spin { to { transform: rotate(360deg); } }
            `}</style>
        </div>
    );

    return (
        <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-xl)' }}>
            <header className="flex justify-between items-end" style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: 'var(--gap-lg)' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem' }}>Global Schedule</h1>
                    <p className="text-muted">Explore upcoming digital exchanges.</p>
                </div>
                <div style={{ position: 'relative' }}>
                    <Search className="text-muted" size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                    <input 
                        type="text" 
                        placeholder="Search topics..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field"
                        style={{ paddingLeft: '3rem', width: '300px' }}
                    />
                </div>
            </header>

            {(message || error) && (
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem', borderColor: message ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                    {message ? <CheckCircle2 className="green-text" /> : <AlertCircle className="red-text" />}
                    <span style={{ fontWeight: 700 }}>{message || error}</span>
                </div>
            )}

            <div className="grid grid-2 gap-xl">
                {filteredSessions.map((session) => (
                    <div key={session._id} className="glass card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', minHeight: '400px' }}>
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-md primary-text">
                                <Clock size={16} />
                                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                                    {new Date(session.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </span>
                            </div>
                            <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-dim)' }}>Confirmed</span>
                        </div>

                        <h3 style={{ fontSize: '1.75rem', lineHeight: '1.2' }}>{session.title}</h3>
                        <p className="text-muted" style={{ flexGrow: 1 }}>{session.description}</p>

                        <div className="flex flex-col gap-lg" style={{ marginTop: 'auto' }}>
                            <div className="flex items-center gap-md" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)' }}>
                                <div className="icon-box" style={{ width: '40px', height: '40px', padding: 0 }}>{session.speaker?.name?.charAt(0)}</div>
                                <div>
                                    <p style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--text-dim)' }}>Principal Speaker</p>
                                    <p style={{ fontWeight: 700 }}>{session.speaker?.name || 'TBA'}</p>
                                </div>
                            </div>

                            {isAttendee && (
                                <button 
                                    onClick={() => handleRegister(session._id)}
                                    className="primary-btn flex items-center justify-center gap-md"
                                >
                                    <CalendarCheck size={18} />
                                    Reserve Interaction Slot
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {filteredSessions.length === 0 && (
                <div style={{ textAlign: 'center', padding: '5rem', background: 'rgba(0,0,0,0.1)', borderRadius: 'var(--radius-xl)' }}>
                    <p className="text-dim">No matching sessions found in current time vector.</p>
                </div>
            )}
            
            <style>{`
                .primary-text { color: var(--primary); }
                .green-text { color: var(--accent-green); }
                .red-text { color: var(--accent-red); }
            `}</style>
        </div>
    );
};

export default Sessions;
