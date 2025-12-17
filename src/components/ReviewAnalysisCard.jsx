import React from 'react';
import { Star, ThumbsUp, ThumbsDown, Camera, Video, User } from 'lucide-react';

const ReviewAnalysisCard = ({ product, rating, reviewCount, sentiment, userMedia }) => {
    return (
        <div className="glass-panel" style={{
            padding: '1.25rem', borderRadius: '16px', background: 'rgba(31, 41, 55, 0.6)',
            border: '1px solid var(--border-color)', marginTop: '1rem', width: '100%'
        }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'white', marginBottom: '0.25rem' }}>
                        Customer Sentiment Analysis
                    </h3>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        Analysis of {reviewCount} real-time reviews for <span style={{ color: 'var(--accent-primary)' }}>{product}</span>
                    </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: '#374151', padding: '0.25rem 0.5rem', borderRadius: '8px' }}>
                    <Star size={16} fill="#fbbf24" color="#fbbf24" />
                    <span style={{ fontWeight: 'bold', color: 'white' }}>{rating}</span>
                </div>
            </div>

            {/* AI Summary */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#34d399', fontWeight: '600', fontSize: '0.9rem' }}>
                        <ThumbsUp size={14} /> What Buyers Love
                    </div>
                    <ul style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '0.8rem', color: '#d1d5db' }}>
                        {sentiment.pros.map((pro, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{pro}</li>)}
                    </ul>
                </div>
                <div style={{ background: 'rgba(239, 68, 68, 0.1)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: '#f87171', fontWeight: '600', fontSize: '0.9rem' }}>
                        <ThumbsDown size={14} /> Common Complaints
                    </div>
                    <ul style={{ paddingLeft: '1.25rem', margin: 0, fontSize: '0.8rem', color: '#d1d5db' }}>
                        {sentiment.cons.map((con, i) => <li key={i} style={{ marginBottom: '0.25rem' }}>{con}</li>)}
                    </ul>
                </div>
            </div>

            {/* Authenticated User Media */}
            <div style={{ marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <Camera size={16} color="var(--accent-secondary)" />
                    <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#e5e7eb' }}>Verified User Gallery</span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem' }}>
                    {userMedia.map((media, idx) => (
                        <div key={idx} style={{
                            aspectRatio: '1', background: '#374151', borderRadius: '8px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            position: 'relative', overflow: 'hidden', border: '1px solid #4b5563'
                        }}>
                            {media.type === 'video' && (
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.3)', zIndex: 2 }}>
                                    <Video size={20} color="white" />
                                </div>
                            )}
                            <User size={24} color="#6b7280" style={{ opacity: 0.5 }} />
                            <div style={{
                                position: 'absolute', bottom: 0, left: 0, right: 0,
                                padding: '2px', background: 'rgba(0,0,0,0.7)',
                                fontSize: '0.6rem', color: '#d1d5db', textAlign: 'center'
                            }}>
                                {media.user}
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#9ca3af', textAlign: 'right', fontStyle: 'italic' }}>
                    Analysis from {reviewCount} recent global reviews
                </div>
            </div>
        </div>
    );
};

export default ReviewAnalysisCard;
