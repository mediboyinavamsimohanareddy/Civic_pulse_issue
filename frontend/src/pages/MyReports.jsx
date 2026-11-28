import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { issueService } from '../services/issueService';
import { FileText, Eye, Search, Filter } from 'lucide-react';

export const MyReports = () => {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    issueService.getMyIssues()
      .then(data => setIssues(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = issues.filter(issue => {
    const matchesFilter = filter === 'ALL' || issue.status === filter;
    const matchesSearch = issue.title.toLowerCase().includes(search.toLowerCase()) ||
                          issue.category.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <CitizenLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Reported Issues</h1>
          <p className="text-sm text-slate-500 mt-1">Review status timeline and administrative remarks for your submitted issues.</p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or category..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-sky-500"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {['ALL', 'REPORTED', 'UNDER_REVIEW', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'].map((st) => (
              <button
                key={st}
                onClick={() => setFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  filter === st ? 'bg-sky-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Reports Grid / Cards */}
        {loading ? (
          <div className="py-12 text-center text-slate-500 text-sm">Loading your reports...</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center bg-white rounded-xl border border-slate-200 p-8 space-y-3">
            <FileText className="w-10 h-10 text-slate-400 mx-auto" />
            <p className="text-base font-bold text-slate-800">No matching issues found</p>
            <p className="text-xs text-slate-500">Try adjusting your filters or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((issue) => (
              <div key={issue.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img src={issue.imageUrl} alt={issue.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={issue.status} />
                    </div>
                    <div className="absolute top-3 right-3">
                      <PriorityBadge priority={issue.priority} />
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded">
                      {issue.category}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base line-clamp-1">{issue.title}</h3>
                    <p className="text-xs text-slate-500 line-clamp-2">{issue.description}</p>
                    
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                      <span>Impact Score: <strong className="text-slate-900">{issue.impactScore}/100</strong></span>
                      <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100">
                  <Link
                    to={`/citizen/issues/${issue.id}`}
                    className="w-full py-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 font-semibold rounded-lg text-xs transition flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4 text-sky-600" />
                    <span>View Full Details & Timeline</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </CitizenLayout>
  );
};
