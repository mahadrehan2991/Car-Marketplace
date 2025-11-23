import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { useGame } from '../context/GameContext';
import './Missions.css';

const MISSIONS_DATA = [
    { id: 1, title: 'Steal Hubcaps', reward: 150, duration: 3000, difficulty: 'Easy' },
    { id: 2, title: 'Street Race', reward: 500, duration: 8000, difficulty: 'Medium' },
    { id: 3, title: 'Heist Setup', reward: 2000, duration: 15000, difficulty: 'Hard' },
];

const Missions = () => {
    const { addMoney } = useGame();
    const [activeMission, setActiveMission] = useState(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let interval;
        if (activeMission) {
            const step = 100 / (activeMission.duration / 100);
            interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        completeMission();
                        return 100;
                    }
                    return prev + step;
                });
            }, 100);
        }
        return () => clearInterval(interval);
    }, [activeMission]);

    const startMission = (mission) => {
        if (activeMission) return;
        setActiveMission(mission);
        setProgress(0);
    };

    const completeMission = () => {
        addMoney(activeMission.reward);
        setActiveMission(null);
        setProgress(0);
    };

    return (
        <div className="missions-container">
            <div className="missions-header">
                <h1>Active Jobs</h1>
                <p>High risk, high reward.</p>
            </div>

            <div className="mission-list">
                {MISSIONS_DATA.map(mission => (
                    <div key={mission.id} className={`mission-card ${activeMission?.id === mission.id ? 'active' : ''}`}>
                        <div className="mission-info">
                            <h3>{mission.title}</h3>
                            <div className="mission-meta">
                                <span className="reward text-money">+${mission.reward}</span>
                                <span className="duration"><Clock size={12} /> {mission.duration / 1000}s</span>
                                <span className={`difficulty ${mission.difficulty.toLowerCase()}`}>{mission.difficulty}</span>
                            </div>
                        </div>

                        <button
                            className="start-btn"
                            onClick={() => startMission(mission)}
                            disabled={activeMission !== null}
                        >
                            {activeMission?.id === mission.id ? 'Running...' : 'Start'}
                        </button>

                        {activeMission?.id === mission.id && (
                            <div className="progress-bar-container">
                                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Missions;
