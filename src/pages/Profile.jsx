import React from 'react';
import { User, Shield, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import './Profile.css';

const Profile = () => {
    const { money, inventory } = useGame();

    // Mock stats
    const level = 1;
    const xp = 450;
    const nextLevelXp = 1000;
    const xpPercentage = (xp / nextLevelXp) * 100;

    return (
        <div className="profile-container">
            <div className="profile-header">
                <div className="avatar-circle">
                    <User size={40} />
                </div>
                <div className="profile-info">
                    <h2>Street Racer</h2>
                    <span className="level-badge">Level {level}</span>
                </div>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon"><Shield size={20} color="var(--color-primary)" /></div>
                    <div className="stat-value">{inventory.length}</div>
                    <div className="stat-label">Parts Owned</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon"><Trophy size={20} color="var(--color-warning)" /></div>
                    <div className="stat-value">3</div>
                    <div className="stat-label">Races Won</div>
                </div>
            </div>

            <div className="xp-section">
                <div className="xp-header">
                    <span>Reputation</span>
                    <span>{xp} / {nextLevelXp}</span>
                </div>
                <div className="xp-bar-bg">
                    <div className="xp-bar-fill" style={{ width: `${xpPercentage}%` }}></div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
