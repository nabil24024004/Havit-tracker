import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Target, ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { signUp } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const { error } = await signUp(email, password, name);
            if (error) {
                setError(error.message);
            } else {
                navigate('/dashboard');
            }
        } catch {
            setError('An unexpected error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-container">
                <Link to="/" className="auth-back">
                    <ArrowLeft size={18} />
                    <span>Back</span>
                </Link>

                <div className="auth-header">
                    <Target size={32} className="auth-logo" />
                    <h1>Create your account</h1>
                    <p>Start building measurable momentum</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {error && (
                        <div className="auth-error">{error}</div>
                    )}

                    <div className="form-group">
                        <label className="label">Full Name</label>
                        <input
                            type="text"
                            className="input"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Email</label>
                        <input
                            type="email"
                            className="input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">Password</label>
                        <input
                            type="password"
                            className="input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            minLength={6}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        disabled={isLoading}
                        style={{ width: '100%' }}
                    >
                        {isLoading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{' '}
                    <Link to="/login">Sign in</Link>
                </p>
            </div>

            <style>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-base);
          padding: var(--space-6);
        }
        
        .auth-container {
          width: 100%;
          max-width: 400px;
        }
        
        .auth-back {
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          color: var(--text-muted);
          margin-bottom: var(--space-8);
          font-size: var(--text-sm);
          transition: color var(--transition-fast);
        }
        
        .auth-back:hover {
          color: var(--text-primary);
          opacity: 1;
        }
        
        .auth-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }
        
        .auth-logo {
          color: var(--accent-primary);
          margin-bottom: var(--space-4);
        }
        
        .auth-header h1 {
          font-size: var(--text-2xl);
          margin-bottom: var(--space-2);
        }
        
        .auth-header p {
          color: var(--text-muted);
        }
        
        .auth-form {
          background: var(--bg-surface);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-xl);
          padding: var(--space-6);
        }
        
        .auth-form .form-group {
          margin-bottom: var(--space-4);
        }
        
        .auth-error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: var(--space-3);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
          font-size: var(--text-sm);
        }
        
        .auth-footer {
          text-align: center;
          margin-top: var(--space-6);
          color: var(--text-muted);
          font-size: var(--text-sm);
        }
        
        .auth-footer a {
          color: var(--accent-primary);
        }
      `}</style>
        </div>
    );
}
