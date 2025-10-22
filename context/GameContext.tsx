import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Vault, Portfolio, Notification, LeaderboardEntry, Transaction } from '../types';
import { INITIAL_VAULTS, INITIAL_PORTFOLIO, GAME_TICK_MS, EVENT_DURATION_MS, EVENT_BOOST, SLASH_CHANCE, SLASH_AMOUNT, LEADERBOARD_DATA } from '../constants';

interface GameState {
  portfolio: Portfolio;
  vaults: Vault[];
  isEventActive: boolean;
  eventEndTime: number;
  notifications: Notification[];
  leaderboard: LeaderboardEntry[];
  transactionHistory: Transaction[];
  stake: (vaultId: string, amount: number) => void;
  unstake: (vaultId: string, amount: number) => void;
  joinEvent: () => void;
}

const GameContext = createContext<GameState | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [portfolio, setPortfolio] = useState<Portfolio>(INITIAL_PORTFOLIO);
  const [vaults, setVaults] = useState<Vault[]>(INITIAL_VAULTS);
  const [isEventActive, setIsEventActive] = useState(false);
  const [eventEndTime, setEventEndTime] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(LEADERBOARD_DATA);
  const [transactionHistory, setTransactionHistory] = useState<Transaction[]>([]);

  const addNotification = (message: string, type: Notification['type']) => {
    setNotifications(prev => [{ id: Date.now(), message, type, timestamp: Date.now() }, ...prev.slice(0, 9)]);
  };

  const stake = (vaultId: string, amount: number) => {
    if (amount <= 0 || amount > portfolio.availableTokens) return;
    const vault = vaults.find(v => v.id === vaultId);
    if (!vault) return;

    setVaults(prevVaults => prevVaults.map(v => v.id === vaultId ? { ...v, staked: v.staked + amount } : v));
    setPortfolio(prev => ({
      ...prev,
      availableTokens: prev.availableTokens - amount,
      totalStaked: prev.totalStaked + amount,
    }));
    addNotification(`Staked ${amount.toFixed(2)} tokens in ${vault.name}`, 'stake');
    
    const newTransaction: Transaction = {
      id: Date.now(),
      type: 'stake',
      amount: amount,
      vaultId: vaultId,
      vaultName: vault.name,
      timestamp: Date.now(),
    };
    setTransactionHistory(prev => [newTransaction, ...prev.slice(0, 19)]);
  };

  const unstake = (vaultId: string, amount: number) => {
    const vault = vaults.find(v => v.id === vaultId);
    if (!vault || amount <= 0 || amount > vault.staked) return;

    setVaults(prevVaults => prevVaults.map(v => v.id === vaultId ? { ...v, staked: v.staked - amount } : v));
    setPortfolio(prev => ({
      ...prev,
      availableTokens: prev.availableTokens + amount,
      totalStaked: prev.totalStaked - amount,
    }));
    addNotification(`Unstaked ${amount.toFixed(2)} tokens from ${vault.name}`, 'unstake');

    const newTransaction: Transaction = {
      id: Date.now(),
      type: 'unstake',
      amount: amount,
      vaultId: vaultId,
      vaultName: vault.name,
      timestamp: Date.now(),
    };
    setTransactionHistory(prev => [newTransaction, ...prev.slice(0, 19)]);
  };
  
  const joinEvent = () => {
    if (isEventActive) return;
    setIsEventActive(true);
    setEventEndTime(Date.now() + EVENT_DURATION_MS);
    addNotification(`Joined Coordination Event! APY boost is active.`, 'event');
  };

  useEffect(() => {
    const gameLoop = setInterval(() => {
      let weeklyRewards = 0;
      let totalSlashed = 0;

      setVaults(currentVaults => 
        currentVaults.map(vault => {
          let currentApy = vault.apy;
          if (isEventActive) {
            currentApy += EVENT_BOOST;
          }

          const reward = (vault.staked * currentApy) / 52; // Weekly reward
          weeklyRewards += reward;
          
          let newStaked = vault.staked + reward;

          if (vault.risk === 'High' && Math.random() < SLASH_CHANCE) {
            const slash = newStaked * SLASH_AMOUNT;
            newStaked -= slash;
            totalSlashed += slash;
            addNotification(`Slashed! Lost ${slash.toFixed(2)} tokens from Vault ${vault.id}.`, 'slash');
          }
          
          return { ...vault, staked: newStaked };
        })
      );
      
      if (weeklyRewards > 0) {
        addNotification(`Earned ${weeklyRewards.toFixed(2)} in weekly rewards!`, 'reward');
      }

      setPortfolio(prev => {
        const newTotalStaked = prev.totalStaked + weeklyRewards - totalSlashed;
        const newTotalBalance = prev.availableTokens + newTotalStaked;
        return {
          ...prev,
          totalStaked: newTotalStaked,
          totalRewards: prev.totalRewards + weeklyRewards,
          totalBalance: newTotalBalance,
        }
      });
      
       setLeaderboard(prev => prev.map(entry => 
        entry.isCurrentUser ? { ...entry, yield: portfolio.totalBalance } : entry
      ).sort((a, b) => b.yield - a.yield).map((e, i) => ({ ...e, rank: i + 1 })));

      if (isEventActive && Date.now() > eventEndTime) {
        setIsEventActive(false);
        addNotification(`Coordination Event has ended.`, 'event');
      }

    }, GAME_TICK_MS);

    return () => clearInterval(gameLoop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEventActive, eventEndTime, portfolio.totalBalance]);


  return (
    <GameContext.Provider value={{ portfolio, vaults, isEventActive, eventEndTime, notifications, leaderboard, transactionHistory, stake, unstake, joinEvent }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
