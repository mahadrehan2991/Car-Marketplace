import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import MobileShell from './components/Layout/MobileShell';
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Garage from './pages/Garage';
import Missions from './pages/Missions';
import Profile from './pages/Profile';

function App() {
  return (
    <GameProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MobileShell />}>
            <Route index element={<Home />} />
            <Route path="market" element={<Marketplace />} />
            <Route path="garage" element={<Garage />} />
            <Route path="missions" element={<Missions />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </Router>
    </GameProvider>
  );
}

export default App;
