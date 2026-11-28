import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../layouts/AdminLayout';
import { adminService } from '../services/adminService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BarChart3, TrendingUp, CheckCircle2, Clock } from 'lucide-react';

export const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService.getAnalytics()
      .then(data => setAnalytics(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <AdminLayout>
        <div className="py-16 text-center text-slate-500 text-sm">Calculating analytics metrics...</div>
      </AdminLayout>
    );
  }

  const COLORS = ['#0284c7', '#d97706', '#6366f1', '#10b981', '#f43f5e'];

  const priorityData = analytics?.priorityDistribution
    ? Object.entries(analytics.priorityDistribution).map(([name, value]) => ({ name, value }))
    : [];

  const categoryData = analytics?.categoryDistribution
    ? Object.entries(analytics.categoryDistribution).map(([name, value]) => ({ name: name.replace('_', ' '), value }))
    : [];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Municipal Analytics & Insights</h1>
          <p className="text-sm text-slate-500 mt-1">Aggregated key performance metrics calculated directly from database records.</p>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase">Resolution Success Rate</p>
            <p className="text-3xl font-extrabold text-emerald-600 mt-1">{analytics?.resolutionPercentage || 0}%</p>
            <p className="text-xs text-slate-400 mt-1">{analytics?.resolvedIssues} out of {analytics?.totalIssues} total issues</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase">Avg. Resolution Speed</p>
            <p className="text-3xl font-extrabold text-sky-600 mt-1">{analytics?.avgResolutionTimeDays || 0} Days</p>
            <p className="text-xs text-slate-400 mt-1">Average time from report submission to resolution</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase">High Priority Volume</p>
            <p className="text-3xl font-extrabold text-rose-600 mt-1">{analytics?.highPriorityIssues || 0}</p>
            <p className="text-xs text-slate-400 mt-1">Critical severity issues requiring immediate dispatch</p>
          </div>
        </div>

        {/* Graphs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Priority Volume Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityData}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900">Category Share</h3>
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
                    label={({ name, value }) => `${name}: ${value}`}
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
        </div>
      </div>
    </AdminLayout>
  );
};
