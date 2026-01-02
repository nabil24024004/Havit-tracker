import { NavLink, useLocation } from 'react-router-dom';
import { Home, Calendar, BarChart3, Settings } from 'lucide-react';
import './BottomNav.css';

const navItems = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/calendar', label: 'Calendar', icon: Calendar },
    { path: '/statistics', label: 'Stats', icon: BarChart3 },
    { path: '/settings', label: 'Settings', icon: Settings },
];

export function BottomNav() {
    const location = useLocation();

    return (
        <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
            {navItems.map(({ path, label, icon: Icon }) => {
                const isActive = location.pathname === path;

                return (
                    <NavLink
                        key={path}
                        to={path}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <Icon aria-hidden="true" />
                        <span>{label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}
