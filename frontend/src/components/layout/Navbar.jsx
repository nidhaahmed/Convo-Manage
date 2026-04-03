import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Calendar, Users, LayoutDashboard, UserCircle } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    
    return (
        <header className="nav-header glass">
            <div className="container flex items-center justify-between" style={{ height: '100%' }}>
                <Link to="/" className="flex items-center gap-md">
                    <div className="icon-box" style={{ borderRadius: 'var(--radius-md)', padding: '0.6rem' }}>
                        <Calendar size={20} />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', letterSpacing: '-0.025em' }}>ConvoManage</span>
                </Link>

                <div className="flex items-center gap-xl">
                    {user ? (
                        <>
                            <nav className="flex items-center gap-lg" style={{ display: 'flex' }}>
                                <NavLink to="/dashboard" className={({isActive}) => isActive ? 'primary-text font-bold' : 'text-muted hover-white'}>Dashboard</NavLink>
                                <NavLink to="/sessions" className={({isActive}) => isActive ? 'primary-text font-bold' : 'text-muted hover-white'}>Sessions</NavLink>
                                {isAdmin && (
                                    <NavLink to="/admin" className={({isActive}) => isActive ? 'primary-text font-bold' : 'text-muted hover-white'}>Admin Panel</NavLink>
                                )}
                            </nav>

                            <div className="flex items-center gap-md" style={{ borderLeft: '1px solid var(--border-glass)', paddingLeft: 'var(--gap-xl)' }}>
                                <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                                    <p style={{ fontSize: '10px', fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{user.role}</p>
                                    <p style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>{user.name}</p>
                                </div>
                                <button 
                                    onClick={logout} 
                                    className="secondary-btn"
                                    style={{ padding: '0.6rem', color: 'var(--text-muted)' }}
                                    title="Logout"
                                >
                                    <LogOut size={18} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-lg">
                            <Link to="/login" className="text-muted hover-white">Login</Link>
                            <Link to="/register" className="primary-btn">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
            <style>{`
                .primary-text { color: var(--primary); }
                .font-bold { font-weight: 700; }
                .text-muted { color: var(--text-muted); }
                .hover-white:hover { color: white; }
            `}</style>
        </header>
    );
};

export default Navbar;
