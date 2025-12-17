import React from 'react';
import { Database, BarChart2, TrendingUp, Package, Lightbulb, Languages, Zap, BrainCircuit } from 'lucide-react';

const AgentNode = ({ icon: Icon, label, isActive, isPulse, color }) => {
    return (
        <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
            opacity: isActive ? 1 : 0.4,
            transform: isActive ? 'scale(1.1)' : 'scale(1)',
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative',
            zIndex: 10
        }}>
            <div style={{
                width: '48px', height: '48px', borderRadius: '12px',
                background: isActive ? `linear-gradient(135deg, ${color}, #1f2937)` : '#1f2937',
                border: `2px solid ${isActive ? color : '#374151'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: isActive ? `0 0 20px ${color}40` : 'none',
                position: 'relative'
            }}>
                <Icon size={24} color={isActive ? '#fff' : '#9ca3af'} />
                {isPulse && (
                    <div style={{
                        position: 'absolute', inset: -4, borderRadius: '14px',
                        border: `2px solid ${color}`, opacity: 0,
                        animation: 'ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite'
                    }} />
                )}
            </div>
            <span style={{
                fontSize: '0.75rem', fontWeight: '600',
                color: isActive ? '#fff' : '#6b7280',
                textAlign: 'center', maxWidth: '80px'
            }}>
                {label}
            </span>
        </div>
    );
};

const ConnectionLine = ({ active }) => (
    <div style={{
        flex: 1, height: '2px', background: '#374151',
        margin: '0 8px', marginBottom: '24px',
        position: 'relative', overflow: 'hidden'
    }}>
        {active && (
            <div style={{
                position: 'absolute', top: 0, left: 0, height: '100%', width: '50%',
                background: 'linear-gradient(90deg, transparent, #8b5cf6, transparent)',
                animation: 'flow 1s linear infinite'
            }} />
        )}
    </div>
);

const MultiAgentOrchestrator = ({ activeStage }) => {
    // defined stages: 'ingestion', 'optimization', 'advice', 'action'

    return (
        <div className="glass-panel" style={{
            padding: '1.5rem', borderRadius: '16px', marginBottom: '1.5rem',
            background: 'rgba(17, 24, 39, 0.7)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BrainCircuit size={18} color="#8b5cf6" />
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#e5e7eb', letterSpacing: '0.5px' }}>
                    SUPERVISOR <span style={{ color: '#9ca3af' }}>// PROCESS ORCHESTRATION</span>
                </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                {/* Stage 1: Ingestion */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <AgentNode
                        icon={Database} label="Data Agent" color="#3b82f6"
                        isActive={activeStage === 'ingestion' || activeStage === 'all'}
                        isPulse={activeStage === 'ingestion'}
                    />
                    <AgentNode
                        icon={BarChart2} label="Analysis" color="#06b6d4"
                        isActive={activeStage === 'ingestion' || activeStage === 'all'}
                        isPulse={activeStage === 'ingestion'}
                    />
                </div>

                <ConnectionLine active={activeStage === 'ingestion'} />

                {/* Stage 2: Optimization */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <AgentNode
                        icon={TrendingUp} label="POA Agent" color="#10b981"
                        isActive={activeStage === 'optimization' || activeStage === 'all'}
                        isPulse={activeStage === 'optimization'}
                    />
                    <AgentNode
                        icon={Package} label="Inventory" color="#f59e0b"
                        isActive={activeStage === 'optimization' || activeStage === 'all'}
                        isPulse={activeStage === 'optimization'}
                    />
                </div>

                <ConnectionLine active={activeStage === 'optimization'} />

                {/* Stage 3: Advice */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <AgentNode
                        icon={Lightbulb} label="Guidance" color="#8b5cf6"
                        isActive={activeStage === 'advice' || activeStage === 'all'}
                        isPulse={activeStage === 'advice'}
                    />
                    <AgentNode
                        icon={Languages} label="Multilingual" color="#ec4899"
                        isActive={activeStage === 'advice' || activeStage === 'all'}
                        isPulse={activeStage === 'advice'}
                    />
                </div>

                <ConnectionLine active={activeStage === 'advice'} />

                {/* Stage 4: Action */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <AgentNode
                        icon={Zap} label="Action" color="#ef4444"
                        isActive={activeStage === 'action' || activeStage === 'all'}
                        isPulse={activeStage === 'action'}
                    />
                    <AgentNode
                        icon={BrainCircuit} label="Learning" color="#6366f1"
                        isActive={activeStage === 'action' || activeStage === 'all'}
                        isPulse={activeStage === 'action'}
                    />
                </div>
            </div>

            <div style={{
                marginTop: '1.5rem', padding: '0.75rem', borderRadius: '8px',
                background: 'rgba(0,0,0,0.3)', borderLeft: '3px solid #8b5cf6',
                fontFamily: 'monospace', fontSize: '0.8rem', color: '#d1d5db',
                display: activeStage ? 'block' : 'none'
            }}>
                <span style={{ color: '#8b5cf6', fontWeight: 'bold' }}>SYSTEM &gt; </span>
                {activeStage === 'ingestion' && "Ingesting real-time market data & sales metrics..."}
                {activeStage === 'optimization' && "Calculating profit maximization strategies..."}
                {activeStage === 'advice' && "Synthesizing localized recommendations..."}
                {activeStage === 'action' && "Executing automated adjustments & learning loops..."}
            </div>

            <style>{`
                @keyframes ping {
                    75%, 100% { transform: scale(1.6); opacity: 0; }
                }
                @keyframes flow {
                    0% { left: -50%; }
                    100% { left: 100%; }
                }
            `}</style>
        </div>
    );
};

export default MultiAgentOrchestrator;
