import React, { useState } from 'react';
import { Settings, Globe, Shield, CreditCard, Link, Check, Loader } from 'lucide-react';

const SettingsPage = ({ currentLang, onLanguageChange, t, isConnected, onConnect }) => {
    const [connecting, setConnecting] = useState(false);
    const [credentials, setCredentials] = useState({
        sellerId: '',
        clientId: '',
        clientSecret: ''
    });

    const handleConnect = () => {
        if (!credentials.sellerId || !credentials.clientId || !credentials.clientSecret) {
            alert("Please enter all Amazon SP-API credentials.");
            return;
        }
        setConnecting(true);
        setTimeout(() => {
            setConnecting(false);
            onConnect(true);
        }, 2500);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCredentials(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Settings size={28} color="var(--accent-primary)" />
                {t.title || 'Settings'}
            </h2>

            <div style={{ display: 'grid', gap: '2rem' }}>
                {/* Integration Section */}
                <section>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'white', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Integrations
                    </h3>
                    <div style={{
                        background: 'var(--bg-tertiary)', padding: '1.5rem', borderRadius: '12px',
                        border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{
                                width: '48px', height: '48px', background: 'white', borderRadius: '8px',
                                display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                                <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" style={{ width: '32px' }} />
                            </div>
                            <div>
                                <div style={{ fontWeight: '600', fontSize: '1rem' }}>Amazon Seller Central</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                                    {isConnected ? 'Connected to Store ID: A2Z-INDIA-884' : 'Connect your seller account to access live data'}
                                </div>
                            </div>
                        </div>

                        {isConnected ? (
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '0.5rem',
                                color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '600'
                            }}>
                                <Check size={18} /> Connected
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px', marginTop: '1rem' }}>
                                <input
                                    type="text"
                                    name="sellerId"
                                    placeholder="Seller ID (e.g., A2Z-INDIA-884)"
                                    value={credentials.sellerId}
                                    onChange={handleInputChange}
                                    style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'white' }}
                                />
                                <input
                                    type="text"
                                    name="clientId"
                                    placeholder="LWA Client ID"
                                    value={credentials.clientId}
                                    onChange={handleInputChange}
                                    style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'white' }}
                                />
                                <input
                                    type="password"
                                    name="clientSecret"
                                    placeholder="LWA Client Secret"
                                    value={credentials.clientSecret}
                                    onChange={handleInputChange}
                                    style={{ padding: '0.75rem', borderRadius: '8px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'white' }}
                                />
                                <button
                                    onClick={handleConnect}
                                    disabled={connecting}
                                    style={{
                                        background: 'var(--accent-secondary)', color: 'white', border: 'none',
                                        padding: '0.75rem', borderRadius: '8px', fontWeight: '600', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem'
                                    }}
                                >
                                    {connecting ? <Loader size={18} className="spin" /> : <Link size={18} />}
                                    {connecting ? 'Validating & Connecting...' : 'Validate Credentials'}
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Language Section */}
                <section>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'white', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                        Localization
                    </h3>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        {[{ code: 'en-US', flag: '🇺🇸', name: 'USA' }, { code: 'en-GB', flag: '🇬🇧', name: 'UK' }, { code: 'es-ES', flag: '🇪🇸', name: 'Spain' }, { code: 'hi-IN', flag: '🇮🇳', name: 'India' }].map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => onLanguageChange(lang)}
                                style={{
                                    padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)',
                                    background: currentLang.code === lang.code ? 'rgba(139, 92, 246, 0.1)' : 'var(--bg-tertiary)',
                                    borderColor: currentLang.code === lang.code ? 'var(--accent-secondary)' : 'var(--border-color)',
                                    cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                                    width: '100px'
                                }}
                            >
                                <span style={{ fontSize: '1.5rem' }}>{lang.flag}</span>
                                <span style={{ fontSize: '0.85rem', fontWeight: currentLang.code === lang.code ? '600' : '400' }}>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                </section>
            </div>
            <style>{`
                @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
                .spin { animation: spin 1s linear infinite; }
            `}</style>
        </div>
    );
};

export default SettingsPage;
