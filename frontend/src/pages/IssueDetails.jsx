import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CitizenLayout } from '../layouts/CitizenLayout';
import { StatusTimeline } from '../components/StatusTimeline';
import { PriorityBadge } from '../components/PriorityBadge';
import { MapView } from '../components/MapView';
import { issueService } from '../services/issueService';
import { MapPin, ThumbsUp, Calendar, User, Sparkles, ArrowLeft } from 'lucide-react';

export const IssueDetails = () => {
  const { id } = useParams();
  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    issueService.getIssueById(id)
      .then(data => setIssue(data))
      .catch(err => setError('Issue not found or unauthorized.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleVote = async () => {
    if (!issue || issue.votedByCurrentUser) return;
    setVoting(true);
    try {
      const updated = await issueService.voteIssue(id);
      setIssue(updated);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to register support.');
    } finally {
      setVoting(false);
    }
  };

  if (loading) {
    return (
      <CitizenLayout>
        <div className="py-16 text-center text-slate-500 text-sm">Loading issue details...</div>
      </CitizenLayout>
    );
  }

  if (error || !issue) {
    return (
      <CitizenLayout>
        <div className="py-16 text-center space-y-4">
          <p className="text-rose-600 font-bold">{error || 'Issue not found'}</p>
          <Link to="/citizen/dashboard" className="px-4 py-2 bg-sky-600 text-white rounded-lg text-xs font-semibold">
            Back to Dashboard
          </Link>
        </div>
      </CitizenLayout>
    );
  }

  return (
    <CitizenLayout>
      <div className="space-y-6">
        <Link to="/citizen/my-reports" className="inline-flex items-center text-sm font-semibold text-sky-600 hover:underline">
          <ArrowLeft className="w-4 h-4 mr-1" /> Back to My Reports
        </Link>

        {/* Header Title Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100 px-3 py-1 rounded-full">
                {issue.category}
              </span>
              <PriorityBadge priority={issue.priority} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{issue.title}</h1>
            <div className="flex items-center space-x-4 text-xs text-slate-500 mt-2">
              <span className="flex items-center"><User className="w-3.5 h-3.5 mr-1" /> {issue.user?.name}</span>
              <span className="flex items-center"><Calendar className="w-3.5 h-3.5 mr-1" /> {new Date(issue.createdAt).toLocaleString()}</span>
              <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> Lat: {issue.latitude.toFixed(4)}, Lon: {issue.longitude.toFixed(4)}</span>
            </div>
          </div>

          <button
            onClick={handleVote}
            disabled={voting || issue.votedByCurrentUser}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 ${
              issue.votedByCurrentUser
                ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                : 'bg-sky-600 hover:bg-sky-500 text-white shadow'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            <span>{issue.votedByCurrentUser ? 'Supported' : 'Support Issue'} ({issue.voteCount})</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Image, Description & Impact Score */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <img src={issue.imageUrl} alt={issue.title} className="w-full h-80 object-cover rounded-lg" />
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-base font-bold text-slate-900">Description</h3>
              <p className="text-sm text-slate-700 leading-relaxed">{issue.description}</p>
            </div>

            {/* Impact Score Engine Breakdown */}
            <div className="bg-slate-900 text-white p-6 rounded-xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-sm font-bold text-sky-400 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" /> Civic Impact Score Engine
                </h3>
                <span className="text-xl font-extrabold text-white">{issue.impactScore} / 100</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="bg-slate-800 p-3 rounded-lg text-center">
                  <p className="text-slate-400 font-semibold">Severity (35%)</p>
                  <p className="text-lg font-bold text-amber-400 mt-1">{issue.severityScore}</p>
                </div>
                <div className="bg-slate-800 p-3 rounded-lg text-center">
                  <p className="text-slate-400 font-semibold">Urgency (30%)</p>
                  <p className="text-lg font-bold text-sky-400 mt-1">{issue.urgencyScore}</p>
                </div>
                <div className="bg-slate-800 p-3 rounded-lg text-center">
                  <p className="text-slate-400 font-semibold">Public Impact (20%)</p>
                  <p className="text-lg font-bold text-indigo-400 mt-1">{issue.publicImpactScore}</p>
                </div>
                <div className="bg-slate-800 p-3 rounded-lg text-center">
                  <p className="text-slate-400 font-semibold">Community (15%)</p>
                  <p className="text-lg font-bold text-emerald-400 mt-1">{issue.communityScore}</p>
                </div>
              </div>

              {issue.aiAnalysis && (
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-xs text-slate-300">
                  <p className="font-semibold text-sky-400">AI Visual Assessment:</p>
                  <p className="mt-1 italic">{issue.aiAnalysis}</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Status Timeline & Location Map */}
          <div className="space-y-6">
            <StatusTimeline
              status={issue.status}
              updates={issue.updates}
              createdAt={issue.createdAt}
              resolvedAt={issue.resolvedAt}
            />

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900">Issue Location Map</h3>
              <MapView issues={[issue]} center={[issue.latitude, issue.longitude]} zoom={15} height="220px" />
            </div>
          </div>
        </div>
      </div>
    </CitizenLayout>
  );
};
