
import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Vault } from '../types';

interface VaultCardProps {
  vault: Vault;
}

const VaultCard: React.FC<VaultCardProps> = ({ vault }) => {
  const { stake, unstake, portfolio, isEventActive } = useGame();
  const [amount, setAmount] = useState('0');
  const [activeTab, setActiveTab] = useState<'stake' | 'unstake'>('stake');
  const numericAmount = parseFloat(amount) || 0;

  const handleStake = () => {
    if (numericAmount > 0) {
      stake(vault.id, numericAmount);
      setAmount('0');
    }
  };

  const handleUnstake = () => {
    if (numericAmount > 0) {
      unstake(vault.id, numericAmount);
      setAmount('0');
    }
  };

  const maxAmount = activeTab === 'stake' ? portfolio.availableTokens : vault.staked;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const percentage = parseFloat(e.target.value);
    const newAmount = (maxAmount * percentage) / 100;
    setAmount(newAmount.toFixed(2));
  };
  
  const sliderValue = maxAmount > 0 ? (numericAmount / maxAmount) * 100 : 0;

  return (
    <div className="bg-symbiotic-gray-800 rounded-lg border border-symbiotic-gray-700/50 overflow-hidden transition-all duration-300 hover:border-symbiotic-green/50">
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-white">{vault.name}</h3>
            <div className={`mt-1 text-sm px-2 py-0.5 rounded-full inline-block ${vault.risk === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
              {vault.risk} Risk
            </div>
          </div>
          <div className="text-right">
            <div className="text-symbiotic-gray-400 text-sm">Effective APY</div>
            <div className="text-2xl font-mono font-medium text-symbiotic-green">
              {(vault.apy * 100).toFixed(0)}%
              {isEventActive && <span className="text-sm ml-1 animate-pulse">+5%</span>}
            </div>
          </div>
        </div>
        <div className="mt-4 text-sm">
          <span className="text-symbiotic-gray-400">Staked: </span>
          <span className="font-mono text-white">{vault.staked.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
        </div>
      </div>
      
      <div className="bg-symbiotic-gray-900/50 p-5">
        <div className="flex border-b border-symbiotic-gray-700/50 mb-4">
          <button onClick={() => { setActiveTab('stake'); setAmount('0'); }} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'stake' ? 'border-b-2 border-symbiotic-green text-symbiotic-green' : 'text-symbiotic-gray-400 hover:text-white'}`}>
            Stake
          </button>
          <button onClick={() => { setActiveTab('unstake'); setAmount('0'); }} className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'unstake' ? 'border-b-2 border-symbiotic-green text-symbiotic-green' : 'text-symbiotic-gray-400 hover:text-white'}`}>
            Unstake
          </button>
        </div>

        <div>
          <div className="flex justify-between items-center text-xs text-symbiotic-gray-400 mb-2">
            <span>Amount</span>
            <span>Available: {maxAmount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>
          </div>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-symbiotic-gray-800 border border-symbiotic-gray-700/50 rounded-md py-2 px-3 text-white font-mono focus:ring-1 focus:ring-symbiotic-green focus:outline-none"
            />
            <button onClick={() => setAmount(maxAmount.toFixed(2))} className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-symbiotic-green/70 hover:text-symbiotic-green">MAX</button>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={sliderValue}
            onChange={handleSliderChange}
            className="w-full h-1 bg-symbiotic-gray-700 rounded-lg appearance-none cursor-pointer mt-3 accent-symbiotic-green"
          />
        </div>
        
        {activeTab === 'stake' ? (
          <button onClick={handleStake} disabled={numericAmount <= 0 || numericAmount > portfolio.availableTokens} className="mt-4 w-full bg-symbiotic-green text-black font-bold py-2 px-4 rounded-md transition-all duration-300 hover:bg-symbiotic-green-300 disabled:bg-symbiotic-gray-600 disabled:cursor-not-allowed">
            Stake Tokens
          </button>
        ) : (
          <button onClick={handleUnstake} disabled={numericAmount <= 0 || numericAmount > vault.staked} className="mt-4 w-full bg-symbiotic-green/80 text-black font-bold py-2 px-4 rounded-md transition-all duration-300 hover:bg-symbiotic-green-300 disabled:bg-symbiotic-gray-600 disabled:cursor-not-allowed">
            Unstake Tokens
          </button>
        )}
      </div>
    </div>
  );
};

export default VaultCard;
