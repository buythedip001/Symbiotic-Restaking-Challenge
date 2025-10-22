import React from 'react';
import { useGame } from '../context/GameContext';
import { Notification } from '../types';
import { RewardIcon, SlashIcon, EventIcon, StakeIcon, UnstakeIcon } from './icons';

const ICONS: Record<Notification['type'], React.ElementType> = {
  reward: RewardIcon,
  slash: SlashIcon,
  event: EventIcon,
  stake: StakeIcon,
  unstake: UnstakeIcon,
};

const COLORS: Record<Notification['type'], string> = {
    reward: 'text-symbiotic-green',
    slash: 'text-red-400',
    event: 'text-blue-400',
    stake: 'text-gray-400',
    unstake: 'text-gray-400',
}

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
  const Icon = ICONS[notification.type] || StakeIcon;
  const color = COLORS[notification.type];
  
  return (
    <li className="flex items-start space-x-3 text-sm">
      <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${color}`} />
      <span className="text-symbiotic-gray-400">{notification.message}</span>
    </li>
  );
};

const Notifications: React.FC = () => {
  const { notifications } = useGame();

  return (
    <div className="bg-symbiotic-gray-800 p-5 rounded-lg border border-symbiotic-gray-700/50">
      <h2 className="text-lg font-semibold mb-4 text-white">Activity Log</h2>
      {notifications.length > 0 ? (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <NotificationItem key={n.id} notification={n} />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-symbiotic-gray-500">No activity yet. Start staking to see updates here.</p>
      )}
    </div>
  );
};

export default Notifications;
