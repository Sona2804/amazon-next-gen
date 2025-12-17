import React from 'react';
import { TrendingUp, DollarSign, Target, BarChart2, CheckCircle } from 'lucide-react';

const ProfitPlanCard = ({ plan }) => {
    const { title, profitPotential, riskLevel, steps, colorLines } = plan;

    return (
        <div className="glass-panel" style={{
            padding: '1.5rem',
            borderRadius: '12px',
            borderLeft: `4px solid ${colorLines}`,
            marginTop: '1rem',
            animation: 'fadeIn 0.5s ease-out'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'white' }}>{title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <span style={{
                            padding: '2px 8px',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            fontSize: '0.75rem',
                            color: colorLines
                        }}>
                            {riskLevel} Risk
                        </span>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Est. Monthly Profit</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-primary)' }}>
                        {profitPotential}
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center' }}>
                    <DollarSign size={16} color="var(--text-secondary)" style={{ marginBottom: '0.25rem' }} />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Margin</div>
                    <div style={{ fontWeight: '600' }}>{plan.margin}</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center' }}>
                    <Target size={16} color="var(--text-secondary)" style={{ marginBottom: '0.25rem' }} />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Conv. Rate</div>
                    <div style={{ fontWeight: '600' }}>{plan.conversionRate}</div>
                </div>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem', borderRadius: '8px', textAlign: 'center' }}>
                    <BarChart2 size={16} color="var(--text-secondary)" style={{ marginBottom: '0.25rem' }} />
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ad Spend</div>
                    <div style={{ fontWeight: '600' }}>{plan.adSpend}</div>
                </div>
            </div>

            <div>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Recommended Strategy
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {steps.map((step, idx) => (
                        <li key={idx} style={{ display: 'flex', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                            <CheckCircle size={16} color={colorLines} style={{ minWidth: '16px', marginTop: '3px' }} />
                            {step}
                        </li>
                    ))}
                </ul>
            </div>

            <button style={{
                width: '100%',
                marginTop: '1.5rem',
                padding: '0.75rem',
                background: `linear-gradient(to right, ${colorLines}, ${colorLines}88)`,
                border: 'none',
                borderRadius: '6px',
                color: 'white',
                fontWeight: '600',
                cursor: 'pointer'
            }}>
                Execute Plan
            </button>
        </div>
    );
};

export default ProfitPlanCard;
