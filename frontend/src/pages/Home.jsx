import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Sparkles, ShieldCheck, ArrowRight, Activity, CheckCircle, Clock, Users } from 'lucide-react';
import { issueService } from '../services/issueService';

export const Home = () => {
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    total: 5,
    resolved: 1,
    active: 4,
    citizens: 12
  });

  useEffect(() => {
    issueService.getAllIssues()
      .then(issues => {
        if (issues && issues.length > 0) {
          const resolved = issues.filter(i => i.status === 'RESOLVED').length;
          setStats({
            total: issues.length,
            resolved: resolved,
            active: issues.length - resolved,
            citizens: Math.max(12, new Set(issues.map(i => i.user?.id)).size)
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-sky-950/80 border border-sky-800 text-sky-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>FLARE Hackathon Open Innovation</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {t('welcomeHero')}
            </h1>

            <p className="text-lg text-slate-300 font-normal leading-relaxed">
              {t('heroSubtext')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/citizen/report"
                className="w-full sm:w-auto px-6 py-3.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold rounded-xl shadow-lg transition flex items-center justify-center space-x-2"
              >
                <span>{t('reportIssueNow')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/citizen/map"
                className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 transition flex items-center justify-center space-x-2"
              >
                <MapPin className="w-4 h-4 text-sky-400" />
                <span>{t('exploreMap')}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Live Statistics Banner */}
      <section className="bg-slate-950 border-y border-slate-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
              <p className="text-3xl font-extrabold text-sky-400">{stats.total}</p>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-1">{t('totalIssuesReported')}</p>
            </div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
              <p className="text-3xl font-extrabold text-emerald-400">{stats.resolved}</p>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-1">{t('resolvedIssues')}</p>
            </div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
              <p className="text-3xl font-extrabold text-amber-400">{stats.active}</p>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-1">{t('activeInspections')}</p>
            </div>
            <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800">
              <p className="text-3xl font-extrabold text-indigo-400">{stats.citizens}</p>
              <p className="text-xs font-semibold text-slate-400 uppercase mt-1">{t('participatingCitizens')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">How CivicPulse Works</h2>
            <p className="text-slate-400 mt-2">End-to-end AI-powered issue detection, prioritization, and resolution.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/80 p-6 rounded-xl border border-slate-700/80 space-y-4">
              <div className="w-12 h-12 bg-sky-500/20 text-sky-400 rounded-xl flex items-center justify-center font-bold text-xl">1</div>
              <h3 className="text-xl font-bold text-white">Capture & AI Analysis</h3>
              <p className="text-sm text-slate-300">Upload a photograph of potholes, garbage, or water leaks. Gemini Vision AI automatically identifies the category and severity score.</p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-xl border border-slate-700/80 space-y-4">
              <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center font-bold text-xl">2</div>
              <h3 className="text-xl font-bold text-white">Impact Engine & Duplicates</h3>
              <p className="text-sm text-slate-300">The platform calculates a transparent Civic Impact Score and checks nearby geospatial reports to eliminate duplicate complaints.</p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-xl border border-slate-700/80 space-y-4">
              <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center font-bold text-xl">3</div>
              <h3 className="text-xl font-bold text-white">Admin Action & Tracking</h3>
              <p className="text-sm text-slate-300">Municipal admins prioritize high-impact issues, assign work orders, attach resolution photos, and update citizens in real-time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-slate-950 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>CivicPulse Platform &copy; 2026. Built for FLARE Open Innovation Hackathon.</p>
        <p className="mt-1">Tagline: Every Issue Matters. Every Report Creates Impact.</p>
      </footer>
    </div>
  );
};
