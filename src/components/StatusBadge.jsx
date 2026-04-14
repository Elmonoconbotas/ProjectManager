import React from 'react';
import { Badge } from '@/components/ui/badge';

const StatusBadge = ({ status, type = 'project' }) => {
  const getVariant = () => {
    if (type === 'project') {
      return status === 'Active' ? 'default' : 'secondary';
    }
    
    if (type === 'task') {
      switch (status) {
        case 'Done':
          return 'default';
        case 'In Progress':
          return 'secondary';
        default:
          return 'outline';
      }
    }

    return 'default';
  };

  const getColor = () => {
    if (type === 'project') {
      return status === 'Active' 
        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' 
        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }

    if (type === 'task') {
      switch (status) {
        case 'Done':
          return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400';
        case 'In Progress':
          return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
        default:
          return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
      }
    }

    return '';
  };

  return (
    <Badge variant={getVariant()} className={`${getColor()} transition-colors duration-200`}>
      {status}
    </Badge>
  );
};

export default StatusBadge;