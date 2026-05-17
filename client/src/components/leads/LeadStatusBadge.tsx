import React from 'react';
import { LeadStatus } from '../../types/lead.types';

interface LeadStatusBadgeProps {
  status: LeadStatus;
}

const statusConfig: Record<LeadStatus, { bg: string; text: string; dot: string }> = {
  [LeadStatus.NEW]: {
    bg: 'bg-blue-50 dark:bg-blue-500/10',
    text: 'text-blue-700 dark:text-blue-400',
    dot: 'bg-blue-500',
  },
  [LeadStatus.CONTACTED]: {
    bg: 'bg-amber-50 dark:bg-amber-500/10',
    text: 'text-amber-700 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  [LeadStatus.QUALIFIED]: {
    bg: 'bg-emerald-50 dark:bg-emerald-500/10',
    text: 'text-emerald-700 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  [LeadStatus.LOST]: {
    bg: 'bg-rose-50 dark:bg-rose-500/10',
    text: 'text-rose-700 dark:text-rose-400',
    dot: 'bg-rose-500',
  },
};

const LeadStatusBadge: React.FC<LeadStatusBadgeProps> = ({ status }) => {
  const config = statusConfig[status];

  return (
    <span
      className={`badge gap-1.5 ${config.bg} ${config.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      {status}
    </span>
  );
};

export default LeadStatusBadge;
