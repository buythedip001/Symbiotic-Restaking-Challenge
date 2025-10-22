
import { Vault, Portfolio, LeaderboardEntry } from './types';

export const INITIAL_TOKENS = 1000;
export const GAME_TICK_MS = 5000; // 5 seconds for a "week"
export const EVENT_DURATION_MS = 60000; // 1 minute
export const EVENT_BOOST = 0.05; // 5% APY boost
export const SLASH_CHANCE = 0.05; // 5% chance per week for high risk
export const SLASH_AMOUNT = 0.1; // 10% loss on staked amount

export const INITIAL_VAULTS: Vault[] = [
  { id: 'A', name: 'Vault A', apy: 0.08, risk: 'Medium', staked: 0 },
  { id: 'B', name: 'Vault B', apy: 0.15, risk: 'High', staked: 0 },
];

export const INITIAL_PORTFOLIO: Portfolio = {
  totalBalance: INITIAL_TOKENS,
  availableTokens: INITIAL_TOKENS,
  totalStaked: 0,
  totalRewards: 0,
};

export const LEADERBOARD_DATA: LeaderboardEntry[] = [
  { rank: 1, name: 'Satoshi', yield: 1250.75 },
  { rank: 2, name: 'Vitalik', yield: 1210.21 },
  { rank: 3, name: 'Hal', yield: 1180.45 },
  { rank: 4, name: 'You', yield: 1000.00, isCurrentUser: true },
  { rank: 5, name: 'Dorian', yield: 980.91 },
  { rank: 6, name: 'Gavin', yield: 950.62 },
];
