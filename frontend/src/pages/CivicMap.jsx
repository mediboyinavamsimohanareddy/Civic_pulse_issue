import React, { useState, useEffect } from 'react';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { MapView } from '../components/MapView';
import { issueService } from '../services/issueService';
import { Filter, Layers } from 'lucide-react';

export const CivicMap = () => {
  const [issues, setIssues] = useState([]);
  const [category, setCategory] = useState('ALL');
  const [priority, setPriority] = useState('ALL');
  const [status, setStatus] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    issueService.getAllIssues()
      .then(data => setIssues(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = issues.filter(issue => {
    const matchCat = category === 'ALL' || issue.category === category;
    const matchPrio = priority === 'ALL' || issue.priority === priority;
    const matchStat = status === 'ALL' || issue.status === status;
    return matchCat && matchPrio && matchStat;
  });

  return (
    <CitizenLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Geospatial Civic Issue Map</h1>
          <p className="text-sm text-slate-500 mt-1">Real-time database-backed map of reported infrastructure and civic problems.</p>
        </div>

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Filter Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:border-sky-500"
            >
              <option value="ALL">All Categories</option>
              <option value="POTHOLE">Potholes</option>
              <option value="GARBAGE">Garbage</option>
              <option value="WATER_LEAKAGE">Water Leakage</option>
              <option value="STREETLIGHT">Streetlights</option>
              <option value="ROAD_DAMAGE">Road Damage</option>
              <option value="DRAINAGE">Drainage</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Filter Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:border-sky-500"
            >
              <option value="ALL">All Priorities</option>
              <option value="HIGH">High Priority (Red Pin)</option>
              <option value="MEDIUM">Medium Priority (Orange Pin)</option>
              <option value="LOW">Low Priority (Green Pin)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Filter Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-medium focus:border-sky-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="REPORTED">Reported</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
            </select>
          </div>
        </div>

        {/* Map */}
        {loading ? (
          <div className="py-16 text-center text-slate-500 text-sm">Loading map markers...</div>
        ) : (
          <MapView issues={filtered} height="600px" />
        )}
      </div>
    </CitizenLayout>
  );
};
