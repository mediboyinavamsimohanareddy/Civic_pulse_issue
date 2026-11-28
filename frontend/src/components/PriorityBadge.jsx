import React from 'react';

export const PriorityBadge = ({ priority }) => {
  const styles = {
    HIGH: 'bg-rose-100 text-rose-800 border-rose-300 font-semibold',
    MEDIUM: 'bg-amber-100 text-amber-800 border-amber-300 font-medium',
    LOW: 'bg-emerald-100 text-emerald-800 border-emerald-300 font-medium'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs border ${styles[priority] || 'bg-slate-100 text-slate-800 border-slate-300'}`}>
      {priority} PRIORITY
    </span>
  );
};
