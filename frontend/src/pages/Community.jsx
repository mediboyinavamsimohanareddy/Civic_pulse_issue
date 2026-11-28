import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatusBadge } from '../components/StatusBadge';
import { issueService } from '../services/issueService';
import { ThumbsUp, Eye, Search } from 'lucide-react';

export const Community = () => {
  const [issues, setIssues] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = () => {
    issueService.getAllIssues()
      .then(data => setIssues(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleVote = async (id) => {
    try {
      await issueService.voteIssue(id);
      fetchIssues();
    } catch (err) {
      alert(err.response?.data?.message || 'Support vote failed.');
    }
  };

  const filtered = issues.filter(i =>
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <CitizenLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Community Civic Issues</h1>
          <p className="text-sm text-slate-500 mt-1">Support neighborhood issues reported by fellow citizens to raise their community score.</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search community issues..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-slate-500 text-sm">Loading community issues...</div>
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
                    <p className="text-[11px] text-slate-400">Reported by {issue.user?.name}</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleVote(issue.id)}
                    disabled={issue.votedByCurrentUser}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                      issue.votedByCurrentUser
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-sky-600 hover:bg-sky-500 text-white shadow'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{issue.votedByCurrentUser ? 'Supported' : 'Support'} ({issue.voteCount})</span>
                  </button>

                  <Link
                    to={`/citizen/issues/${issue.id}`}
                    className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold rounded-lg text-xs transition flex items-center space-x-1"
                  >
                    <Eye className="w-3.5 h-3.5 text-sky-600" />
                    <span>Details</span>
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
