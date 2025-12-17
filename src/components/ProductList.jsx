import React from 'react';
import { Plus, Search, Filter } from 'lucide-react';

const ProductList = ({ currencySymbol, t }) => {
    // Mock Data
    const products = [
        { id: 1, name: 'Wireless Headphones', sku: 'WH-001', price: 49.99, stock: 120, status: 'Active' },
        { id: 2, name: 'Smart Yoga Mat', sku: 'YM-002', price: 29.99, stock: 45, status: 'Low Stock' },
        { id: 3, name: 'Bluetooth Speaker', sku: 'BS-003', price: 35.50, stock: 0, status: 'Inactive' },
        { id: 4, name: 'Laptop Stand', sku: 'LS-004', price: 22.00, stock: 80, status: 'Active' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return '#10b981';
            case 'Low Stock': return '#f59e0b';
            case 'Inactive': return '#ef4444';
            default: return '#888';
        }
    };

    return (
        <div style={{ animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', fontWeight: '700' }}>{t.title}</h2>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={18} /> {t.addProduct}
                </button>
            </div>

            <div className="glass-panel" style={{ borderRadius: '12px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            <th style={{ padding: '1rem' }}>{t.colName}</th>
                            <th style={{ padding: '1rem' }}>{t.colSku}</th>
                            <th style={{ padding: '1rem' }}>{t.colPrice}</th>
                            <th style={{ padding: '1rem' }}>{t.colStock}</th>
                            <th style={{ padding: '1rem' }}>{t.colStatus}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '1rem', fontWeight: '500' }}>{p.name}</td>
                                <td style={{ padding: '1rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>{p.sku}</td>
                                <td style={{ padding: '1rem' }}>{currencySymbol}{p.price}</td>
                                <td style={{ padding: '1rem' }}>{p.stock}</td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        fontSize: '0.8rem',
                                        background: `rgba(${parseInt(getStatusColor(p.status).slice(1), 16) >> 16}, ${(parseInt(getStatusColor(p.status).slice(1), 16) >> 8) & 255}, ${parseInt(getStatusColor(p.status).slice(1), 16) & 255}, 0.1)`,
                                        color: getStatusColor(p.status),
                                        border: `1px solid ${getStatusColor(p.status)}`
                                    }}>
                                        {/* Mapping status to translation if possible, else original string */}
                                        {p.status === 'Active' ? t.active : p.status === 'Inactive' ? t.inactive : t.lowStock}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ProductList;
