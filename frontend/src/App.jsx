import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProtectedRoute } from './routes/ProtectedRoute';

// Pages
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { CitizenDashboard } from './pages/CitizenDashboard';
import { ReportIssue } from './pages/ReportIssue';
import { MyReports } from './pages/MyReports';
import { IssueDetails } from './pages/IssueDetails';
import { CivicMap } from './pages/CivicMap';
import { Community } from './pages/Community';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminIssues } from './pages/AdminIssues';
import { DuplicateReports } from './pages/DuplicateReports';
import { Analytics } from './pages/Analytics';

import { PulseBotWidget } from './components/PulseBotWidget';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/citizen/map" element={<CivicMap />} />

            {/* Protected Citizen Routes */}
            <Route path="/citizen/dashboard" element={<ProtectedRoute><CitizenDashboard /></ProtectedRoute>} />
            <Route path="/citizen/report" element={<ProtectedRoute><ReportIssue /></ProtectedRoute>} />
            <Route path="/citizen/my-reports" element={<ProtectedRoute><MyReports /></ProtectedRoute>} />
            <Route path="/citizen/issues/:id" element={<ProtectedRoute><IssueDetails /></ProtectedRoute>} />
            <Route path="/citizen/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />

            {/* Protected Admin Routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/issues" element={<ProtectedRoute adminOnly={true}><AdminIssues /></ProtectedRoute>} />
            <Route path="/admin/duplicates" element={<ProtectedRoute adminOnly={true}><DuplicateReports /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute adminOnly={true}><Analytics /></ProtectedRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <PulseBotWidget />
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}
