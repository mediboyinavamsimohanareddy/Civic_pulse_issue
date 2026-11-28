import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { StatCard } from '../components/StatCard';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { issueService } from '../services/issueService';
import { FileText, Clock, AlertCircle, CheckCircle2, PlusCircle, Map, ArrowRight } from 'lucide-react';

export const CitizenDashboard = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    issueService.getMyIssues()
      .then(data => setIssues(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const total = issues.length;
  const pending = issues.filter(i => i.status === 'REPORTED').length;
  const inProgress = issues.filter(i => i.status === 'IN_PROGRESS' || i.status === 'UNDER_REVIEW').length;
  const resolved = issues.filter(i => i.status === 'RESOLVED').length;

  return (
    <CitizenLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 rounded-2xl border border-slate-700 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Citizen Control Center</h1>
            <p className="text-sm text-slate-300 mt-1">Track your submitted issues and explore community impacts.</p>
          </div>
          <Link
            to="/citizen/report"
            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl shadow-md transition flex items-center space-x-2 text-sm"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Report New Issue</span>
          </Link>
        </div>

        {/* Statistic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard title="My Submissions" value={total} icon={FileText} color="sky" />
          <StatCard title="Pending Review" value={pending} icon={Clock} color="amber" />
          <StatCard title="In Inspection / Work" value={inProgress} icon={AlertCircle} color="indigo" />
          <StatCard title="Resolved Issues" value={resolved} icon={CheckCircle2} color="emerald" />
        </div>

        {/* Recent Reports List */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Recent Reported Issues</h2>
            <Link to="/citizen/my-reports" className="text-sm font-semibold text-sky-600 hover:underline flex items-center">
              View All <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-slate-500 text-sm">Loading your reported issues...</div>
          ) : issues.length === 0 ? (
            <div className="py-12 text-center space-y-3 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <FileText className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">No issues reported yet</p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">Help improve your neighborhood by reporting potholes, garbage accumulation, or street faults.</p>
              <Link
                to="/citizen/report"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-sky-600 text-white font-medium text-xs rounded-lg hover:bg-sky-500"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Submit First Report</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {issues.slice(0, 5).map((issue) => (
                <div key={issue.id} className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/50 p-2 rounded-lg transition">
                  <div className="flex items-center space-x-4">
                    <img src={issue.imageUrl} alt={issue.title} className="w-16 h-16 object-cover rounded-lg border border-slate-200 flex-shrink-0" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-sm">{issue.title}</span>
                        <PriorityBadge priority={issue.priority} />
                      </div>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-1">{issue.description}</p>
                      <p className="text-[11px] text-slate-400 mt-1">Submitted on {new Date(issue.createdAt).toLocaleDateString()} • Impact Score: <span className="font-semibold text-slate-700">{issue.impactScore}/100</span></p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 self-end sm:self-center">
                    <StatusBadge status={issue.status} />
                    <Link
                      to={`/citizen/issues/${issue.id}`}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition"
                    >
                      Track Progress
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </CitizenLayout>
  );
};
