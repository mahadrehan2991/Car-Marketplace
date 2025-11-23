import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
    const navigate = useNavigate();

    return (
        <div className="home-container">
            <div className="hero-section">
                <h1>Welcome to<br /><span className="text-money">Los Santos</span><br />Customs</h1>
                <p>The city is yours. Build your ride.</p>
            </div>

            <div className="quick-actions">
                <div className="action-card market" onClick={() => navigate('/market')}>
                    <h3>Black Market</h3>
                    <p>Buy Parts</p>
                    <ArrowRight className="arrow" />
                </div>
                <div className="action-card missions" onClick={() => navigate('/missions')}>
                    <h3>Jobs</h3>
                    <p>Earn Cash</p>
                    <ArrowRight className="arrow" />
                </div>
            </div>

            <div className="news-feed">
                <h3>Street News</h3>
                <div className="news-item">
                    <span className="news-tag">EVENT</span>
                    <p>Double XP on all street races this weekend!</p>
                </div>
                <div className="news-item">
                    <span className="news-tag warning">WANTED</span>
                    <p>Police activity high in Downtown.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
