import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  FileText, 
  Map, 
  Users, 
  Copy, 
  BarChart3, 
  LogOut, 
  ShieldAlert,
  SlidersHorizontal
} from 'lucide-react';

export const Sidebar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { t } = useLanguage();

  const citizenLinks = [
    { to: '/citizen/dashboard', label: t('overview'), icon: LayoutDashboard },
    { to: '/citizen/report', label: t('reportAnIssue'), icon: PlusCircle },
    { to: '/citizen/my-reports', label: t('myReports'), icon: FileText },
    { to: '/citizen/map', label: t('civicMap'), icon: Map },
    { to: '/citizen/community', label: t('communityIssues'), icon: Users },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: t('adminDashboard'), icon: LayoutDashboard },
    { to: '/admin/issues', label: t('allIssues'), icon: SlidersHorizontal },
    { to: '/admin/duplicates', label: t('duplicateReports'), icon: Copy },
    { to: '/admin/analytics', label: t('analytics'), icon: BarChart3 },
    { to: '/citizen/map', label: t('civicMap'), icon: Map },
  ];

  const links = isAdmin ? adminLinks : citizenLinks;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between border-r border-slate-800">
      <div className="space-y-6">
        {/* User Role Badge */}
        <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
          <div className="flex items-center space-x-3">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${isAdmin ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-slate-950'}`}>
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-400 font-medium flex items-center">
                {isAdmin ? <ShieldAlert className="w-3 h-3 text-amber-400 mr-1" /> : null}
                {user?.role}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-sm font-semibold'
                      : 'hover:bg-slate-800 hover:text-white text-slate-400'
                  }`
                }
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Logout button */}
      <button
        onClick={logout}
        className="flex items-center space-x-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-rose-950/40 hover:text-rose-400 transition border border-transparent hover:border-rose-900/50"
      >
        <LogOut className="w-5 h-5" />
        <span>{t('signOut')}</span>
      </button>
    </aside>
  );
};
