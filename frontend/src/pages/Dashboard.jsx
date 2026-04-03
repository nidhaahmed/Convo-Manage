import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getDashboardStats } from '../api/api';
import { 
    Calendar, 
    Users, 
    ArrowRight,
    UserCircle,
    UserCheck,
    LayoutDashboard
} from 'lucide-react';

const Dashboard = () => {
    const { user, isAdmin } = useAuth();
    const [stats, setStats] = useState({
        attendees: 0,
        sessions: 0,
        speakers: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch dashboard stats', error);
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center" style={{ minHeight: '50vh' }}>
           <div className="spinner"></div>
           <style>{`
                .spinner {
                    width: 40px;
                    height: 40px;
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
            <header>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard Monitoring</h1>
                <p className="text-muted">Hello, {user?.name}. Access your overview below.</p>
            </header>

            <div className="stat-grid">
                {isAdmin && (
                    <>
                        <div className="glass stat-card">
                            <div className="icon-box"><UserCheck size={24} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Registered Attendees</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stats.attendees}</p>
                            </div>
                        </div>
                        <div className="glass stat-card">
                            <div className="icon-box"><Calendar size={24} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Live Sessions</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stats.sessions}</p>
                            </div>
                        </div>
                        <div className="glass stat-card">
                            <div className="icon-box"><UserCircle size={24} /></div>
                            <div>
                                <p style={{ fontSize: '0.75rem', fontWeight: '800', color: 'var(--text-dim)', textTransform: 'uppercase' }}>Active Speakers</p>
                                <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{stats.speakers}</p>
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="grid grid-2 gap-xl">
                <div className="glass card">
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 'var(--gap-md)' }}>
                        <LayoutDashboard size={20} className="primary-text" />
                        Quick Access
                    </h2>
                    <div className="flex flex-col gap-md">
                        <Link to="/sessions" className="secondary-btn flex items-center justify-between">
                            Explore Sessions
                            <ArrowRight size={16} />
                        </Link>
                        {isAdmin && (
                            <Link to="/admin" className="primary-btn flex items-center justify-between">
                                Admin Protocol
                                <ArrowRight size={16} />
                            </Link>
                        )}
                    </div>
                </div>

                <div className="glass card">
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: 'var(--gap-md)' }}>
                        <Users size={20} className="primary-text" />
                        Team Updates
                    </h2>
                    <div className="text-muted" style={{ padding: '2rem', textAlign: 'center', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)' }}>
                        <p style={{ fontSize: '0.85rem' }}>System diagnostics running. All nodes operational.</p>
                    </div>
                </div>
            </div>
            <style>{`
                .primary-text { color: var(--primary); }
            `}</style>
        </div>
    );
};

export default Dashboard;
