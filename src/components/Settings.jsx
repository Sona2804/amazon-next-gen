import React, { useState } from 'react';
import { Globe, Save, Monitor, Shield } from 'lucide-react';
import { LANGUAGES } from './LanguageSelector';

const Settings = ({ currentLang, onLanguageChange, t }) => {
    const [activeMarkets, setActiveMarkets] = useState(['en-US', 'hi-IN']);

    const toggleMarket = (code) => {
        setActiveMarkets(prev =>
            prev.includes(code)
                ? prev.filter(c => c !== code)
                : [...prev, code]
        );
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out', maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '2rem' }}>{t.title}</h2>

            {/* Account Section */}
            <section style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Globe size={20} color="var(--accent-secondary)" /> {t.globalMarkets}
                </h3>
                <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        Select the marketplaces you want to actively sell in. The Profit Agent will analyze these regions.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                        {LANGUAGES.map((lang) => (
                            <label key={lang.code} style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                padding: '1rem',
                                borderRadius: '8px',
                                background: activeMarkets.includes(lang.code) ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255,255,255,0.05)',
                                border: activeMarkets.includes(lang.code) ? '1px solid var(--accent-secondary)' : '1px solid transparent',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}>
                                <input
                                    type="checkbox"
                                    checked={activeMarkets.includes(lang.code)}
                                    onChange={() => toggleMarket(lang.code)}
                                    style={{ width: '16px', height: '16px', accentColor: 'var(--accent-secondary)' }}
                                />
                                <div>
                                    <div style={{ fontSize: '1.2rem' }}>{lang.flag}</div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: '500' }}>{lang.name}</div>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>
            </section>

            {/* Preferences */}
            <section style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Monitor size={20} color="var(--accent-primary)" /> {t.preferences}
                </h3>
                <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px' }}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>{t.defaultRegion}</label>
                        <select
                            value={currentLang.code}
                            onChange={(e) => onLanguageChange(LANGUAGES.find(l => l.code === e.target.value))}
                            style={{
                                width: '100%', padding: '0.75rem', borderRadius: '8px',
                                background: 'var(--bg-primary)', border: '1px solid var(--border-color)',
                                color: 'white'
                            }}
                        >
                            {LANGUAGES.map(l => (
                                <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
                            ))}
                        </select>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 0', borderTop: '1px solid var(--border-color)' }}>
                        <div>
                            <div style={{ fontWeight: '500' }}>{t.autoTranslate}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Automatically translate agent answers to local language</div>
                        </div>
                        <div style={{ width: '40px', height: '24px', background: 'var(--accent-secondary)', borderRadius: '12px', position: 'relative' }}>
                            <div style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', right: '3px' }}></div>
                        </div>
                    </div>
                </div>
            </section>

            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Save size={18} /> {t.save}
            </button>

        </div>
    );
};

export default Settings;
