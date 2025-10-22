
import React from 'react';
import { useGame } from '../context/GameContext';

const StatCard: React.FC<{ label: string; value: string; className?: string }> = ({ label, value, className }) => (
  <div className="flex justify-between items-baseline">
    <span className="text-symbiotic-gray-400 text-sm">{label}</span>
    <span className={`font-mono font-medium text-symbiotic-green ${className}`}>{value}</span>
  </div>
);

const Portfolio: React.FC = () => {
  const { portfolio } = useGame();

  const formatNumber = (num: number) => num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="bg-symbiotic-gray-800 p-5 rounded-lg border border-symbiotic-gray-700/50">
      <h2 className="text-lg font-semibold mb-4 text-white">My Portfolio</h2>
      <div className="space-y-3">
        <StatCard label="Total Balance" value={formatNumber(portfolio.totalBalance)} className="text-xl" />
        <hr className="border-symbiotic-gray-700/50" />
        <StatCard label="Available Tokens" value={formatNumber(portfolio.availableTokens)} />
        <StatCard label="Total Staked" value={formatNumber(portfolio.totalStaked)} />
        <StatCard label="Total Rewards" value={formatNumber(portfolio.totalRewards)} />
      </div>
    </div>
  );
};

export default Portfolio;
