import React from 'react';
import { Globe } from 'lucide-react';

export const LANGUAGES = [
    { code: 'en-US', name: 'English (US)', currency: '$', flag: '🇺🇸' },
    { code: 'en-GB', name: 'English (UK)', currency: '£', flag: '🇬🇧' },
    { code: 'hi-IN', name: 'Hindi (India)', currency: '₹', flag: '🇮🇳' },
    { code: 'es-ES', name: 'Spanish', currency: '€', flag: '🇪🇸' },
];

const LanguageSelector = ({ currentLang, onLanguageChange }) => {
    return (
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Globe size={18} color="var(--text-secondary)" style={{ marginRight: '0.5rem' }} />
            <select
                value={currentLang.code}
                onChange={(e) => {
                    const selected = LANGUAGES.find(l => l.code === e.target.value);
                    onLanguageChange(selected);
                }}
                style={{
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    outline: 'none'
                }}
            >
                {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code} style={{ background: '#333' }}>
                        {lang.flag} {lang.name}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSelector;
