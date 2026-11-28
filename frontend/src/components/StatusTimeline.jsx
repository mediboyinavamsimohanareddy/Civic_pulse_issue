import React from 'react';
import { CheckCircle2, Clock, AlertCircle, ShieldAlert } from 'lucide-react';
import { StatusBadge } from './StatusBadge';

export const StatusTimeline = ({ status, updates = [], createdAt, resolvedAt }) => {
  const steps = [
    { key: 'REPORTED', label: 'Reported', desc: 'Submitted by citizen' },
    { key: 'UNDER_REVIEW', label: 'Under Review', desc: 'Verified by municipal officer' },
    { key: 'IN_PROGRESS', label: 'In Progress', desc: 'Work order assigned to field crew' },
    { key: 'RESOLVED', label: 'Resolved', desc: 'Issue inspected and fixed' }
  ];

  const isRejected = status === 'REJECTED';

  const getStepIndex = (st) => {
    switch (st) {
      case 'REPORTED': return 0;
      case 'UNDER_REVIEW': return 1;
      case 'IN_PROGRESS': return 2;
      case 'RESOLVED': return 3;
      default: return -1;
    }
  };

  const currentIndex = getStepIndex(status);

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900">Resolution Progress Timeline</h3>
        <StatusBadge status={status} />
      </div>

      {isRejected ? (
        <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-start space-x-3">
          <ShieldAlert className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Report Rejected</p>
            <p className="text-xs text-rose-700 mt-1">This issue was reviewed and rejected by the administrator.</p>
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="overflow-hidden mb-8">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 -z-0"></div>
              <div 
                className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-sky-600 transition-all duration-500 -z-0"
                style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
              ></div>

              {steps.map((step, idx) => {
                const isCompleted = idx <= currentIndex;
                const isCurrent = idx === currentIndex;

                return (
                  <div key={step.key} className="flex flex-col items-center relative z-10 bg-white px-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
                      isCompleted 
                        ? 'bg-sky-600 border-sky-600 text-white shadow-md' 
                        : 'bg-white border-slate-300 text-slate-400'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                    </div>
                    <span className={`text-xs font-semibold mt-2 ${isCurrent ? 'text-sky-700 font-bold' : isCompleted ? 'text-slate-800' : 'text-slate-400'}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Audit History Logs */}
      {updates && updates.length > 0 && (
        <div className="mt-6 border-t border-slate-100 pt-4 space-y-3">
          <h4 className="text-sm font-semibold text-slate-700">Official Action History</h4>
          <div className="space-y-3">
            {updates.map((update, idx) => (
              <div key={idx} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-900">{update.adminName} (Administrator)</span>
                  <span className="text-slate-400 font-normal">{new Date(update.createdAt).toLocaleString()}</span>
                </div>
                <p className="text-sky-700 font-medium">Changed status: <span className="font-bold">{update.oldStatus || 'NONE'} → {update.newStatus}</span></p>
                {update.remarks && <p className="text-slate-600 italic">"{update.remarks}"</p>}
                {update.resolutionImageUrl && (
                  <div className="mt-2">
                    <p className="font-semibold text-slate-700 mb-1">Resolution Evidence Photo:</p>
                    <img src={update.resolutionImageUrl} alt="Resolution" className="w-32 h-24 object-cover rounded border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
