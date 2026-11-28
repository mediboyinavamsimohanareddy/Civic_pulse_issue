import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, LogOut, LayoutDashboard, Shield, Bell, Globe, Check } from 'lucide-react';
import api from '../services/api';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = () => {
    api.get('/notifications')
      .then(res => setNotifications(res.data))
      .catch(() => {});

    api.get('/notifications/unread-count')
      .then(res => setUnreadCount(res.data.count))
      .catch(() => {});
  };

  const handleMarkRead = () => {
    api.post('/notifications/read-all')
      .then(() => {
        setUnreadCount(0);
        fetchNotifications();
      })
      .catch(() => {});
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 font-bold text-xl tracking-tight">
            <div className="p-2 bg-sky-500 rounded-lg text-slate-900">
              <MapPin className="w-5 h-5 text-slate-950 font-bold" />
            </div>
            <span>Civic<span className="text-sky-400">Pulse</span></span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-300">
            <Link to="/" className="hover:text-sky-400 transition-colors">{t('home')}</Link>
            <Link to="/citizen/map" className="hover:text-sky-400 transition-colors">{t('civicMap')}</Link>
            <Link to="/citizen/community" className="hover:text-sky-400 transition-colors">{t('communityIssues')}</Link>
          </div>

          {/* Right Section: Language, Notifications & User Profile */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <div className="relative flex items-center bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700 text-xs font-semibold text-slate-300 space-x-1">
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="EN" className="bg-slate-900">EN (English)</option>
                <option value="HI" className="bg-slate-900">HI (हिन्दी)</option>
                <option value="TE" className="bg-slate-900">TE (తెలుగు)</option>
              </select>
            </div>

            {user && (
              /* Bell Notifications Button & Popover */
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifs(!showNotifs);
                    if (unreadCount > 0) handleMarkRead();
                  }}
                  className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition relative"
                  title="Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full ring-2 ring-slate-900"></span>
                  )}
                </button>

                {showNotifs && (
                  <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 p-3 space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="font-bold text-white text-sm">Action Updates</span>
                      <button onClick={handleMarkRead} className="text-[10px] text-sky-400 hover:underline">Mark Read</button>
                    </div>

                    <div className="max-h-64 overflow-y-auto space-y-2">
                      {notifications.length === 0 ? (
                        <p className="text-center py-6 text-slate-500">No new notifications</p>
                      ) : (
                        notifications.map((n) => (
                          <div key={n.id} className="p-2.5 bg-slate-800/80 rounded-xl border border-slate-700/80 space-y-1">
                            <p className="font-bold text-sky-300">{n.title}</p>
                            <p className="text-slate-300 leading-snug">{n.message}</p>
                            <p className="text-[10px] text-slate-500">{new Date(n.createdAt).toLocaleTimeString()}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {user ? (
              <div className="flex items-center space-x-2">
                <Link
                  to={user.role === 'ADMIN' ? '/admin/dashboard' : '/citizen/dashboard'}
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium border border-slate-700 transition"
                >
                  {user.role === 'ADMIN' ? <Shield className="w-4 h-4 text-amber-400" /> : <LayoutDashboard className="w-4 h-4 text-sky-400" />}
                  <span>{user.name.split(' ')[0]}</span>
                </Link>

                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2 text-sm font-medium">
                <Link to="/login" className="text-slate-300 hover:text-white px-3 py-2 transition">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold rounded-lg shadow-sm transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
