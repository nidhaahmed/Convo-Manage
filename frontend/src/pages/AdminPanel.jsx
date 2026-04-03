import React, { useState, useEffect } from 'react';
import { getSpeakers, createSession, createSpeaker } from '../api/api';
import { 
    Users, 
    Plus, 
    UserPlus, 
    CheckCircle2, 
    AlertCircle, 
    Save, 
    Settings,
    ChevronRight,
    Search
} from 'lucide-react';

const AdminPanel = () => {
    const [speakers, setSpeakers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('sessions');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const [sessionForm, setSessionForm] = useState({
        title: '',
        description: '',
        speaker: '',
        startTime: '',
        endTime: ''
    });

    const [speakerForm, setSpeakerForm] = useState({
        userId: '',
        name: '',
        bio: '',
        topics: ''
    });

    useEffect(() => {
        fetchSpeakers();
    }, []);

    const fetchSpeakers = async () => {
        try {
            const data = await getSpeakers();
            setSpeakers(data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch speakers', error);
        }
    };

    const handleSessionSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            await createSession(sessionForm);
            setMessage('Session created successfully!');
            setSessionForm({ title: '', description: '', speaker: '', startTime: '', endTime: '' });
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create session');
        }
    };

    const handleSpeakerSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            const topicsArray = speakerForm.topics.split(',').map(t => t.trim());
            await createSpeaker({ ...speakerForm, topics: topicsArray });
            setMessage('Speaker profile created successfully!');
            setSpeakerForm({ userId: '', name: '', bio: '', topics: '' });
            fetchSpeakers();
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create speaker');
        }
    };

    return (
        <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-xl)' }}>
            <header className="flex justify-between items-center" style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: 'var(--gap-xl)' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', display: 'flex', alignItems: 'center', gap: 'var(--gap-md)' }}>
                        <Settings className="primary-text" size={32} />
                        Administrative Protocol
                    </h1>
                    <p className="text-muted">Configure infrastructure and global sessions.</p>
                </div>
                
                <div className="glass" style={{ padding: '0.25rem', borderRadius: 'var(--radius-xl)' }}>
                    <button 
                        onClick={() => setActiveTab('sessions')}
                        className={activeTab === 'sessions' ? 'primary-btn' : 'secondary-btn'}
                    >
                        Sessions
                    </button>
                    <button 
                        onClick={() => setActiveTab('speakers')}
                        className={activeTab === 'speakers' ? 'primary-btn' : 'secondary-btn'}
                    >
                        Speakers
                    </button>
                </div>
            </header>

            {(message || error) && (
                <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem', borderColor: message ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                    {message ? <CheckCircle2 className="green-text" /> : <AlertCircle className="red-text" />}
                    <span style={{ fontWeight: 700 }}>{message || error}</span>
                </div>
            )}

            <div className="grid grid-2 gap-xl">
                <div className="glass card">
                    {activeTab === 'sessions' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 'var(--gap-md)' }}>
                                <Plus size={20} className="primary-text" />
                                Initialize Session
                            </h2>
                            <form onSubmit={handleSessionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)' }}>
                                <input 
                                    type="text" 
                                    placeholder="Session Architecture Title" 
                                    className="input-field"
                                    value={sessionForm.title}
                                    onChange={(e) => setSessionForm({...sessionForm, title: e.target.value})}
                                    required
                                />
                                <textarea 
                                    placeholder="Technical description of the exchange..." 
                                    className="input-field"
                                    style={{ height: '150px', resize: 'none' }}
                                    value={sessionForm.description}
                                    onChange={(e) => setSessionForm({...sessionForm, description: e.target.value})}
                                    required
                                ></textarea>
                                
                                <div className="grid grid-2 gap-md">
                                    <select 
                                        className="input-field"
                                        value={sessionForm.speaker}
                                        onChange={(e) => setSessionForm({...sessionForm, speaker: e.target.value})}
                                        required
                                        style={{ appearance: 'none' }}
                                    >
                                        <option value="" disabled>Assign Speaker</option>
                                        {speakers.map(s => (
                                            <option key={s._id} value={s._id} style={{ background: '#020617' }}>{s.name}</option>
                                        ))}
                                    </select>
                                    <div style={{ display: 'flex', gap: 'var(--gap-sm)' }}>
                                        <input 
                                            type="datetime-local" 
                                            className="input-field"
                                            value={sessionForm.startTime}
                                            onChange={(e) => setSessionForm({...sessionForm, startTime: e.target.value})}
                                            required
                                            style={{ fontSize: '10px' }}
                                        />
                                        <input 
                                            type="datetime-local" 
                                            className="input-field"
                                            value={sessionForm.endTime}
                                            onChange={(e) => setSessionForm({...sessionForm, endTime: e.target.value})}
                                            required
                                            style={{ fontSize: '10px' }}
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="primary-btn flex items-center justify-center gap-md">
                                    <Save size={18} />
                                    Publish Protocol
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: 'var(--gap-md)' }}>
                                <UserPlus size={20} className="primary-text" />
                                Onboard Expert
                            </h2>
                            <form onSubmit={handleSpeakerSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--gap-md)' }}>
                                <div className="grid grid-2 gap-md">
                                    <input 
                                        type="text" 
                                        placeholder="User Identifier (ID)" 
                                        className="input-field"
                                        value={speakerForm.userId}
                                        onChange={(e) => setSpeakerForm({...speakerForm, userId: e.target.value})}
                                        required
                                        style={{ fontFamily: 'monospace', fontSize: '12px' }}
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Full Public Name" 
                                        className="input-field"
                                        value={speakerForm.name}
                                        onChange={(e) => setSpeakerForm({...speakerForm, name: e.target.value})}
                                        required
                                    />
                                </div>
                                <textarea 
                                    placeholder="Speaker specialized credentials..." 
                                    className="input-field"
                                    style={{ height: '150px', resize: 'none' }}
                                    value={speakerForm.bio}
                                    onChange={(e) => setSpeakerForm({...speakerForm, bio: e.target.value})}
                                    required
                                ></textarea>
                                <input 
                                    type="text" 
                                    placeholder="Expert Domains (AI, BLOCKCHAIN...)" 
                                    className="input-field"
                                    value={speakerForm.topics}
                                    onChange={(e) => setSpeakerForm({...speakerForm, topics: e.target.value})}
                                    required
                                />
                                <button type="submit" className="primary-btn flex items-center justify-center gap-md">
                                    <UserPlus size={18} />
                                    Verify & Onboard
                                </button>
                            </form>
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-lg">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--gap-md)', opacity: 0.8 }}>
                        <Users size={18} />
                        Speaker Index
                    </h3>
                    <div className="flex flex-col gap-md" style={{ maxHeight: '700px', overflowY: 'auto', paddingRight: '0.5rem' }}>
                        {speakers.length > 0 ? speakers.map((speaker) => (
                            <div key={speaker._id} className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div className="icon-box" style={{ width: '40px', height: '40px', padding: 0 }}>{speaker.name?.charAt(0)}</div>
                                <div style={{ flexGrow: 1 }}>
                                    <p style={{ fontWeight: 700, fontSize: '1.1rem' }}>{speaker.name}</p>
                                    <p style={{ fontSize: '10px', color: 'var(--text-dim)', textTransform: 'lowercase' }}>{speaker.userId?.email || 'Expert'}</p>
                                </div>
                                <ChevronRight size={16} style={{ color: 'var(--text-dim)' }} />
                            </div>
                        )) : (
                            <div className="text-muted" style={{ textAlign: 'center', padding: '5rem', background: 'rgba(0,0,0,0.1)', borderRadius: 'var(--radius-xl)' }}>
                                Waiting for data...
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            <style>{`
                .primary-text { color: var(--primary); }
                .green-text { color: var(--accent-green); }
                .red-text { color: var(--accent-red); }
                ::-webkit-scrollbar { width: 4px; }
            `}</style>
        </div>
    );
};

export default AdminPanel;
