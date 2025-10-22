import React from 'react';
import { useGame } from '../context/GameContext';
import { Transaction } from '../types';
import { StakeIcon, UnstakeIcon } from './icons';

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const isStake = transaction.type === 'stake';
  const Icon = isStake ? StakeIcon : UnstakeIcon;
  const color = isStake ? 'text-symbiotic-green' : 'text-red-400';

  const formatTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <li className="flex items-center space-x-3 text-sm py-2">
      <Icon className={`w-6 h-6 flex-shrink-0 ${color}`} />
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <span className="font-medium text-white capitalize">{transaction.type} in {transaction.vaultName}</span>
          <span className={`font-mono font-medium ${color}`}>
            {isStake ? '+' : '-'}{transaction.amount.toFixed(2)}
          </span>
        </div>
        <div className="text-xs text-symbiotic-gray-400 mt-0.5">
          {formatTimeAgo(transaction.timestamp)}
        </div>
      </div>
    </li>
  );
};

const TransactionHistory: React.FC = () => {
  const { transactionHistory } = useGame();

  return (
    <div className="bg-symbiotic-gray-800 p-5 rounded-lg border border-symbiotic-gray-700/50">
      <h2 className="text-lg font-semibold mb-2 text-white">Transaction History</h2>
      {transactionHistory.length > 0 ? (
        <ul className="space-y-1 divide-y divide-symbiotic-gray-700/50 -my-2 max-h-60 overflow-y-auto">
          {transactionHistory.map((t) => (
            <TransactionItem key={t.id} transaction={t} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-symbiotic-gray-500 mt-4">
          Your stake and unstake operations will appear here.
        </p>
      )}
    </div>
  );
};

export default TransactionHistory;
