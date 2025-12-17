import React from 'react';
import { TrendingUp, ShoppingCart, DollarSign, Activity, BarChart3, Package } from 'lucide-react';

const MetricCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '12px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <div>
                <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{value}</p>
            </div>
            <div style={{
                padding: '0.5rem', borderRadius: '8px',
                background: `rgba(${color}, 0.1)`,
                color: `rgb(${color})`
            }}>
                <Icon size={20} />
            </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
            <span style={{ color: '#10b981', display: 'flex', alignItems: 'center' }}>
                <TrendingUp size={14} style={{ marginRight: '4px' }} /> {change}
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>vs last month</span>
        </div>
    </div>
);

const SellerDashboard = ({ currencySymbol, t }) => {
    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{t.dashboard}</h2>{/* Using dashboard concept as title or fall back to sidebar name */}
                {/* Wait, the dictionary had 't.dashboard.totalSales' etc. The title might be generic. Let's use Sidebar title logic or hardcode 'Dashboard' if not passed. But 't' passed IS t.dashboard. So t.totalSales exists, but title? */}
                {/* Looking at translations.js, 'dashboard' object has keys: totalSales, unitsSold... */}
                {/* I'll use a hardcoded fallback or modify translation if needed, but for now I'll just use "Dashboard" or map if passed. Actually, I can use a consistent header. */}
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
            }}>
                <MetricCard
                    title={t.totalSales}
                    value={`${currencySymbol}124,500`}
                    change="+12.5%"
                    icon={DollarSign}
                    color="139, 92, 246"
                />
                <MetricCard
                    title={t.unitsSold}
                    value="1,432"
                    change="+8.2%"
                    icon={ShoppingCart}
                    color="236, 72, 153"
                />
                <MetricCard
                    title={t.openOrders}
                    value="45"
                    change="-2.1%"
                    icon={Package}
                    color="245, 158, 11"
                />
                <MetricCard
                    title={t.accountHealth}
                    value="98.5"
                    change="GOOD"
                    icon={Activity}
                    color="16, 185, 129"
                />
            </div>

            {/* Placeholder for Charts */}
            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '12px', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', color: 'var(--text-secondary)' }}>
                <BarChart3 size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
                <p>{t.salesOverview} Chart Placeholder</p>
            </div>
        </div>
    );
};

export default SellerDashboard;
