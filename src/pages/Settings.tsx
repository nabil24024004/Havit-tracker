import { useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function Settings() {
    const { profile, signOut } = useAuth();
    const navigate = useNavigate();

    const handleSignOut = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-base)',
            padding: 'var(--space-6)'
        }}>
            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-4)',
                    marginBottom: 'var(--space-8)'
                }}>
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => navigate('/dashboard')}
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-semibold)' }}>
                        Settings
                    </h1>
                </div>

                {/* Profile Section */}
                <div className="bento-card" style={{ marginBottom: 'var(--space-4)' }}>
                    <span className="text-xs uppercase text-muted" style={{ marginBottom: 'var(--space-4)', display: 'block' }}>
                        Profile
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                        <div style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: 'var(--radius-full)',
                            background: 'var(--bg-elevated)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <User size={24} className="text-muted" />
                        </div>
                        <div>
                            <div style={{ fontWeight: 'var(--weight-medium)', marginBottom: 'var(--space-1)' }}>
                                {profile?.full_name || 'Momentum User'}
                            </div>
                            <div className="text-sm text-muted">
                                {profile?.email}
                            </div>
                        </div>
                    </div>
                </div>

                {/* About Section */}
                <div className="bento-card" style={{ marginBottom: 'var(--space-4)' }}>
                    <span className="text-xs uppercase text-muted" style={{ marginBottom: 'var(--space-4)', display: 'block' }}>
                        About
                    </span>
                    <div style={{ marginBottom: 'var(--space-3)' }}>
                        <div style={{ fontWeight: 'var(--weight-semibold)', fontSize: 'var(--text-lg)' }}>
                            Momentum
                        </div>
                        <div className="text-sm text-muted">Version 2.0.0 — Bento Dashboard</div>
                    </div>
                    <p className="text-sm text-secondary" style={{ lineHeight: 'var(--leading-relaxed)' }}>
                        A visual habit operating system that turns daily actions into measurable momentum.
                        What gets visualized gets improved.
                    </p>
                </div>

                {/* Sign Out */}
                <div className="bento-card">
                    <span className="text-xs uppercase text-muted" style={{ marginBottom: 'var(--space-4)', display: 'block' }}>
                        Account
                    </span>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={handleSignOut}
                        style={{ width: '100%' }}
                    >
                        <LogOut size={16} />
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
