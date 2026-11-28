import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../layouts/AdminLayout';
import { adminService } from '../services/adminService';
import { Copy, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

export const DuplicateReports = () => {
  const [duplicates, setDuplicates] = useState([]);
  const [radius, setRadius] = useState(150);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDuplicates();
  }, [radius]);

  const fetchDuplicates = () => {
    setLoading(true);
    adminService.getDuplicates(radius)
      .then(data => setDuplicates(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleConfirmDuplicate = async (candidateId, originalId) => {
    try {
      await adminService.confirmDuplicate(candidateId, originalId);
      alert('Duplicate candidate relationship confirmed!');
      fetchDuplicates();
    } catch (err) {
      alert('Action failed.');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Geospatial Duplicate Detection</h1>
            <p className="text-sm text-slate-500 mt-1">Identifies nearby unresolved issues matching category within configurable search radius.</p>
          </div>

          <div className="flex items-center space-x-2 bg-white p-2 rounded-xl border border-slate-200 shadow-sm text-xs font-semibold">
            <span>Detection Radius:</span>
            <select
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="p-1.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-900"
            >
              <option value={50}>50 meters</option>
              <option value={150}>150 meters</option>
              <option value={300}>300 meters</option>
              <option value={500}>500 meters</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-500 text-sm">Scanning for geospatial duplicate candidates...</div>
        ) : duplicates.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-xl border border-slate-200 p-8 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <p className="text-base font-bold text-slate-800">No Potential Duplicates Detected</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">All active reports within {radius} meters have distinct locations or categories.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {duplicates.map((dup, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center">
                    <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Potential Duplicate Candidate
                  </span>
                  <span className="text-xs font-semibold text-slate-600">
                    Proximity: <strong className="text-slate-900">{dup.distanceMeters} meters away</strong>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  {/* Original Report */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Primary Report #{dup.originalIssue?.id}</span>
                    <div className="flex items-center space-x-3">
                      <img src={dup.originalIssue?.imageUrl} alt="" className="w-16 h-16 object-cover rounded-lg border" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{dup.originalIssue?.title}</h4>
                        <p className="text-slate-500">{dup.originalIssue?.category} • Impact: {dup.originalIssue?.impactScore}/100</p>
                        <p className="text-slate-400">By {dup.originalIssue?.user?.name}</p>
                      </div>
                    </div>
                  </div>

                  {/* Candidate Report */}
                  <div className="p-4 bg-amber-50/50 rounded-xl border border-amber-200 space-y-2 text-xs">
                    <span className="font-bold text-amber-800 uppercase tracking-wider text-[10px]">Duplicate Candidate #{dup.candidateIssue?.id}</span>
                    <div className="flex items-center space-x-3">
                      <img src={dup.candidateIssue?.imageUrl} alt="" className="w-16 h-16 object-cover rounded-lg border" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{dup.candidateIssue?.title}</h4>
                        <p className="text-slate-500">{dup.candidateIssue?.category} • Impact: {dup.candidateIssue?.impactScore}/100</p>
                        <p className="text-slate-400">By {dup.candidateIssue?.user?.name}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <p className="text-xs text-slate-500 italic">Match reason: {dup.matchReason}</p>
                  <button
                    onClick={() => handleConfirmDuplicate(dup.candidateIssue?.id, dup.originalIssue?.id)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-lg text-xs shadow transition flex items-center space-x-1"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Confirm Duplicate</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
