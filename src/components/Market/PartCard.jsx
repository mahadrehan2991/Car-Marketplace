import React from 'react';
import { ShoppingCart, DollarSign } from 'lucide-react';
import './PartCard.css';

const PartCard = ({ item, onAction, actionLabel = 'Buy', disabled = false }) => {
    const getRarityColor = (rarity) => {
        switch (rarity) {
            case 'Common': return '#bdc3c7';
            case 'Uncommon': return '#2ecc71';
            case 'Rare': return '#3498db';
            case 'Epic': return '#9b59b6';
            case 'Legendary': return '#f1c40f';
            default: return '#fff';
        }
    };

    const borderColor = getRarityColor(item.rarity);

    return (
        <div className="part-card-wrapper">
            <div className="part-card" style={{ '--rarity-color': borderColor }}>
                <div className="card-header">
                    <span className="rarity-badge" style={{ backgroundColor: borderColor }}>
                        {item.rarity}
                    </span>
                    <span className="part-type">{item.type}</span>
                </div>

                <div className="card-image-placeholder">
                    {/* Placeholder for 3D model or image */}
                    <div className="cube"></div>
                </div>

                <div className="card-info">
                    <h3>{item.name}</h3>
                    <div className="price-tag">
                        <DollarSign size={16} />
                        {item.price.toLocaleString()}
                    </div>
                </div>

                <button
                    className="action-btn"
                    onClick={() => onAction(item)}
                    disabled={disabled}
                >
                    {actionLabel} <ShoppingCart size={16} />
                </button>
            </div>
        </div>
    );
};

export default PartCard;
