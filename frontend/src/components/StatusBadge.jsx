import React from 'react';

export const StatusBadge = ({ status }) => {
  const styles = {
    REPORTED: 'bg-sky-100 text-sky-800 border-sky-300',
    UNDER_REVIEW: 'bg-amber-100 text-amber-800 border-amber-300',
    IN_PROGRESS: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    RESOLVED: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    REJECTED: 'bg-rose-100 text-rose-800 border-rose-300'
  };

  const labels = {
    REPORTED: 'Reported',
    UNDER_REVIEW: 'Under Review',
    IN_PROGRESS: 'In Progress',
    RESOLVED: 'Resolved',
    REJECTED: 'Rejected'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || 'bg-slate-100 text-slate-800'}`}>
      {labels[status] || status}
    </span>
  );
};
