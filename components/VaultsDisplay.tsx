
import React from 'react';
import { useGame } from '../context/GameContext';
import VaultCard from './VaultCard';

const VaultsDisplay: React.FC = () => {
  const { vaults } = useGame();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Restaking Vaults</h2>
      {vaults.map(vault => (
        <VaultCard key={vault.id} vault={vault} />
      ))}
    </div>
  );
};

export default VaultsDisplay;
