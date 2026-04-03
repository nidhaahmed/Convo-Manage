import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="container flex-grow pt-xl pb-xl">
                {children}
            </main>
            <footer className="footer glass-high">
                <div className="container">
                    <div className="flex flex-col items-center gap-md">
                        <div className="text-4xl h1 italic text-gradient tracking-tighter">ConvoManage</div>
                        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '0.9rem' }}>
                            Bridging the gap between knowledge and connection. The definitive platform for global digital exchange.
                        </p>
                        <div className="flex gap-lg mt-md" style={{ color: 'var(--text-dim)', fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                            <span style={{ cursor: 'pointer' }}>Twitter</span>
                            <span style={{ cursor: 'pointer' }}>LinkedIn</span>
                            <span style={{ cursor: 'pointer' }}>Legal</span>
                        </div>
                    </div>
                    <div className="mt-xl" style={{ fontSize: '0.7rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                       &copy; 2026 ConvoManage System &bull; All Protocols Reserved
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
