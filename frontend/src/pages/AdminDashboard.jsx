import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../layouts/AdminLayout';
import { StatCard } from '../components/StatCard';
import { PriorityBadge } from '../components/PriorityBadge';
import { StatusBadge } from '../components/StatusBadge';
import { adminService } from '../services/adminService';
import { ShieldAlert, FileText, CheckCircle2, Clock, AlertTriangle, ArrowRight, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      adminService.getDashboardStats(),
      adminService.getAllIssues()
    ])
      .then(([statsData, issuesData]) => {
        setStats(statsData);
        setIssues(issuesData);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="py-16 text-center text-slate-500 text-sm">Loading administrator dashboard...</div>
      </AdminLayout>
    );
  }

  const COLORS = ['#0284c7', '#d97706', '#6366f1', '#10b981', '#f43f5e'];

  const categoryData = stats?.categoryDistribution
    ? Object.entries(stats.categoryDistribution).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  const statusData = stats?.statusDistribution
    ? Object.entries(stats.statusDistribution).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-sky-950 text-white p-6 rounded-2xl border border-slate-800 shadow-md flex items-center justify-between">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Municipal Operations Portal</span>
            </div>
            <h1 className="text-2xl font-bold">Administrator Command Center</h1>
            <p className="text-sm text-slate-300 mt-1">Review incoming reports, inspect AI confidence, manage work status, and track resolution timelines.</p>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard title="Total Complaints" value={stats?.totalIssues || 0} icon={FileText} color="sky" />
          <StatCard title="High Priority Queue" value={stats?.highPriorityIssues || 0} icon={AlertTriangle} color="rose" />
          <StatCard title="Pending Review" value={stats?.pendingIssues || 0} icon={Clock} color="amber" />
          <StatCard title="Resolved Issues" value={stats?.resolvedIssues || 0} icon={CheckCircle2} color="emerald" subtext={`Resolution Rate: ${stats?.resolutionPercentage || 0}%`} />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Distribution Pie */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Issue Category Distribution</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status Distribution Bar Chart */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Work Status Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#0284c7" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Priority Action Queue Table */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">All Submitted Issues Management</h2>
            <Link to="/admin/issues" className="text-sm font-semibold text-sky-600 hover:underline flex items-center">
              Open Full Manager <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Issue</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Impact Score</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {issues.slice(0, 8).map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono text-slate-500">#{issue.id}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        <img src={issue.imageUrl} alt="" className="w-10 h-10 object-cover rounded border" />
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{issue.title}</p>
                          <p className="text-[11px] text-slate-400">By {issue.user?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-slate-800">{issue.category}</td>
                    <td className="p-3 font-extrabold text-sky-700">{issue.impactScore}/100</td>
                    <td className="p-3"><PriorityBadge priority={issue.priority} /></td>
                    <td className="p-3"><StatusBadge status={issue.status} /></td>
                    <td className="p-3">
                      <Link
                        to={`/admin/issues`}
                        className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded text-[11px]"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};
