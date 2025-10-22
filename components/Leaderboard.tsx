
import React from 'react';
import { useGame } from '../context/GameContext';

const Leaderboard: React.FC = () => {
  const { leaderboard } = useGame();

  return (
    <div className="bg-symbiotic-gray-800 p-5 rounded-lg border border-symbiotic-gray-700/50">
      <h2 className="text-lg font-semibold mb-4 text-white">Weekly Leaderboard</h2>
      <ul className="space-y-3">
        {leaderboard.map((entry) => (
          <li
            key={entry.rank}
            className={`flex items-center justify-between p-2 rounded-md ${
              entry.isCurrentUser ? 'bg-symbiotic-green/10 border border-symbiotic-green/30' : ''
            }`}
          >
            <div className="flex items-center space-x-3">
              <span className="font-mono text-sm text-symbiotic-gray-400 w-6 text-center">{entry.rank}</span>
              <span className={`font-medium ${entry.isCurrentUser ? 'text-symbiotic-green' : 'text-white'}`}>{entry.name}</span>
            </div>
            <span className={`font-mono text-sm ${entry.isCurrentUser ? 'text-symbiotic-green' : 'text-symbiotic-gray-400'}`}>
              {entry.yield.toLocaleString('en-US', { maximumFractionDigits: 2 })}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
