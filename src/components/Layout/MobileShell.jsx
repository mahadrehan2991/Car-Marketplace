import React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Home, Wrench, User, Crosshair } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import './MobileShell.css';

const MobileShell = () => {
    const { money, notifications } = useGame();
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        { icon: Home, path: '/', label: 'Home' },
        { icon: ShoppingBag, path: '/market', label: 'Market' },
        { icon: Crosshair, path: '/missions', label: 'Jobs' },
        { icon: Wrench, path: '/garage', label: 'Garage' },
        { icon: User, path: '/profile', label: 'Profile' },
    ];

    return (
        <div className="mobile-wrapper">
            <div className="scanlines"></div>

            {/* Top Bar */}
            <header className="top-bar">
                <div className="money-display">
                    <span className="currency">$</span>
                    <span className="amount">{money.toLocaleString()}</span>
                </div>
                <div className="level-display">LVL 1</div>
            </header>

            {/* Notifications */}
            <div className="notification-area">
                {notifications.map(n => (
                    <div key={n.id} className={`notification ${n.type}`}>
                        {n.msg}
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <main className="content-area">
                <Outlet />
            </main>

            {/* Bottom Nav */}
            <nav className="bottom-nav">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <button
                            key={item.path}
                            className={`nav-btn ${isActive ? 'active' : ''}`}
                            onClick={() => navigate(item.path)}
                        >
                            <item.icon size={24} />
                            <span className="nav-label">{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
};

export default MobileShell;
