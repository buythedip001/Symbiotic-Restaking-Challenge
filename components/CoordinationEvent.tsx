
import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { EVENT_DURATION_MS } from '../constants';

const CoordinationEvent: React.FC = () => {
  const { isEventActive, eventEndTime, joinEvent } = useGame();
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (isEventActive) {
      const updateTimer = () => {
        const remaining = Math.max(0, eventEndTime - Date.now());
        setTimeLeft(remaining);
      };
      updateTimer();
      const interval = setInterval(updateTimer, 1000);
      return () => clearInterval(interval);
    }
  }, [isEventActive, eventEndTime]);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-symbiotic-gray-800 p-5 rounded-lg border border-symbiotic-gray-700/50">
      <h2 className="text-lg font-semibold text-white">Coordination Event</h2>
      {isEventActive ? (
        <div className="mt-4 text-center">
          <p className="text-symbiotic-gray-400">APY Boost Active!</p>
          <p className="text-3xl font-mono font-bold text-symbiotic-green my-2">{formatTime(timeLeft)}</p>
          <p className="text-sm text-symbiotic-gray-400">Remaining</p>
        </div>
      ) : (
        <>
          <p className="mt-2 text-sm text-symbiotic-gray-400">
            Join with others for a collective APY boost across all vaults.
          </p>
          <button
            onClick={joinEvent}
            className="mt-4 w-full bg-symbiotic-green/90 text-black font-bold py-2 px-4 rounded-md transition-all duration-300 hover:bg-symbiotic-green"
          >
            Join Event (+5% APY)
          </button>
        </>
      )}
    </div>
  );
};

export default CoordinationEvent;
