import React from 'react';
import { useGame } from '../context/GameContext';
import PartCard from '../components/Market/PartCard';
import './Garage.css';

const Garage = () => {
    const { inventory, sellItem } = useGame();

    return (
        <div className="garage-container">
            <div className="garage-header">
                <h1>My Garage</h1>
                <p>Manage your stash. Sell parts for cash.</p>
            </div>

            <div className="items-grid">
                {inventory.map((item, index) => (
                    <PartCard
                        key={`${item.id}-${index}`}
                        item={item}
                        onAction={() => sellItem(index)}
                        actionLabel="Sell"
                    />
                ))}
                {inventory.length === 0 && (
                    <div className="empty-garage">
                        <p>Your garage is empty.</p>
                        <p className="sub-text">Hit the market to buy upgrades.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Garage;
