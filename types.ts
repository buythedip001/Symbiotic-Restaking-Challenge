export interface Vault {
  id: string;
  name: string;
  apy: number;
  risk: 'Medium' | 'High';
  staked: number;
}

export interface Portfolio {
  totalBalance: number;
  availableTokens: number;
  totalStaked: number;
  totalRewards: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  yield: number;
  isCurrentUser?: boolean;
}

export interface Notification {
  id: number;
  message: string;
  type: 'reward' | 'slash' | 'event' | 'stake' | 'unstake';
  timestamp: number;
}

export interface Transaction {
  id: number;
  type: 'stake' | 'unstake';
  amount: number;
  vaultId: string;
  vaultName: string;
  timestamp: number;
}
