
import React from 'react';
import { GameProvider } from './context/GameContext';
import Header from './components/Header';
import Portfolio from './components/Portfolio';
import VaultsDisplay from './components/VaultsDisplay';
import Leaderboard from './components/Leaderboard';
import CoordinationEvent from './components/CoordinationEvent';
import Notifications from './components/Notifications';
import TransactionHistory from './components/TransactionHistory';

const App: React.FC = () => {
  return (
    <GameProvider>
      <div className="min-h-screen bg-symbiotic-gray-900 text-symbiotic-green font-sans">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Column */}
            <div className="lg:col-span-3 space-y-6">
              <Portfolio />
              <CoordinationEvent />
              <TransactionHistory />
            </div>

            {/* Middle Column */}
            <div className="lg:col-span-6">
              <VaultsDisplay />
            </div>

            {/* Right Column */}
            <div className="lg:col-span-3 space-y-6">
              <Leaderboard />
              <Notifications />
            </div>

          </div>
        </main>
      </div>
    </GameProvider>
  );
};

export default App;