import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { useGame } from '../context/GameContext';
import PartCard from '../components/Market/PartCard';
import './Marketplace.css';

const Marketplace = () => {
    const { marketItems, buyItem, money } = useGame();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const categories = ['All', 'Performance', 'Wheels', 'Body', 'Electronics', 'Cosmetic'];

    const filteredItems = marketItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || item.type === filterType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="marketplace-container">
            <div className="market-header">
                <h1>Black Market</h1>
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search parts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-scroll">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-chip ${filterType === cat ? 'active' : ''}`}
                            onClick={() => setFilterType(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="items-grid">
                {filteredItems.map(item => (
                    <PartCard
                        key={item.id}
                        item={item}
                        onAction={buyItem}
                        actionLabel="Buy"
                        disabled={money < item.price}
                    />
                ))}
                {filteredItems.length === 0 && (
                    <div className="no-results">
                        <p>No parts found on the street.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
