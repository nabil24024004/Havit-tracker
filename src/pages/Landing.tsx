import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle, Target } from 'lucide-react';
import './Landing.css';

export function Landing() {
    return (
        <div className="landing-page">
            {/* Navigation */}
            <nav className="landing-nav">
                <div className="landing-nav-brand">
                    <Target size={24} className="landing-logo" />
                    <span>Momentum</span>
                </div>
                <Link to="/login" className="btn btn-ghost">
                    Sign In
                </Link>
            </nav>

            {/* Hero Section */}
            <section className="landing-hero">
                <div className="landing-hero-content">
                    <h1 className="landing-title">
                        Turn daily actions into
                        <span className="landing-title-accent"> measurable momentum</span>
                    </h1>
                    <p className="landing-subtitle">
                        A visual habit operating system that makes progress undeniable.
                        No streaks to lose. No guilt. Just you, growing — visually.
                    </p>
                    <div className="landing-cta">
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Start Building Momentum
                            <ArrowRight size={18} />
                        </Link>
                        <Link to="/login" className="btn btn-secondary btn-lg">
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="landing-features">
                <div className="landing-feature">
                    <div className="landing-feature-icon">
                        <BarChart3 size={24} />
                    </div>
                    <h3>Visual Progress</h3>
                    <p>See your consistency transform into data-driven insights</p>
                </div>
                <div className="landing-feature">
                    <div className="landing-feature-icon">
                        <CheckCircle size={24} />
                    </div>
                    <h3>Daily Logging</h3>
                    <p>One-tap check-ins that instantly update all aggregates</p>
                </div>
                <div className="landing-feature">
                    <div className="landing-feature-icon">
                        <Target size={24} />
                    </div>
                    <h3>Streak Milestones</h3>
                    <p>Cumulative progress that never resets on a single miss</p>
                </div>
            </section>

            {/* Footer */}
            <footer className="landing-footer">
                <p>What gets visualized gets improved.</p>
            </footer>
        </div>
    );
}
