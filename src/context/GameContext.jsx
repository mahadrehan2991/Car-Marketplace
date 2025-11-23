import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

const INITIAL_MARKET_ITEMS = [
    { id: 1, name: 'Turbocharger T3', price: 1200, type: 'Performance', rarity: 'Common' },
    { id: 2, name: 'Nitrous Kit', price: 3500, type: 'Performance', rarity: 'Rare' },
    { id: 3, name: 'Racing Slicks', price: 800, type: 'Wheels', rarity: 'Common' },
    { id: 4, name: 'Carbon Hood', price: 2100, type: 'Body', rarity: 'Uncommon' },
    { id: 5, name: 'ECU Chip', price: 5000, type: 'Electronics', rarity: 'Epic' },
    { id: 6, name: 'Neon Underglow', price: 400, type: 'Cosmetic', rarity: 'Common' },
];

export const GameProvider = ({ children }) => {
    const [money, setMoney] = useState(2500);
    const [inventory, setInventory] = useState([]);
    const [marketItems, setMarketItems] = useState(INITIAL_MARKET_ITEMS);
    const [notifications, setNotifications] = useState([]);

    // Market Fluctuation Logic
    useEffect(() => {
        const interval = setInterval(() => {
            setMarketItems(prev => prev.map(item => {
                const volatility = 0.1; // 10% change max
                const change = 1 + (Math.random() * volatility * 2 - volatility);
                return { ...item, price: Math.floor(item.price * change) };
            }));
        }, 10000); // Every 10 seconds

        return () => clearInterval(interval);
    }, []);

    const buyItem = (item) => {
        if (money >= item.price) {
            setMoney(prev => prev - item.price);
            setInventory(prev => [...prev, item]);
            addNotification(`Bought ${item.name} for $${item.price}`);
            return true;
        } else {
            addNotification("Insufficient Funds!", "error");
            return false;
        }
    };

    const sellItem = (itemIndex) => {
        const item = inventory[itemIndex];
        // Sell for 80% of current market value (or base price if not in market)
        const marketVal = marketItems.find(i => i.id === item.id)?.price || item.price;
        const sellPrice = Math.floor(marketVal * 0.8);

        setMoney(prev => prev + sellPrice);
        setInventory(prev => prev.filter((_, idx) => idx !== itemIndex));
        addNotification(`Sold ${item.name} for $${sellPrice}`);
    };

    const addMoney = (amount) => {
        setMoney(prev => prev + amount);
        addNotification(`Received $${amount}`, 'success');
    };

    const addNotification = (msg, type = 'info') => {
        const id = Date.now();
        setNotifications(prev => [...prev, { id, msg, type }]);
        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    };

    return (
        <GameContext.Provider value={{
            money,
            inventory,
            marketItems,
            buyItem,
            sellItem,
            addMoney,
            notifications
        }}>
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => useContext(GameContext);
