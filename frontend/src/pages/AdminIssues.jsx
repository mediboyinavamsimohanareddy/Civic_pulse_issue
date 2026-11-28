import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../layouts/AdminLayout';
import { StatusBadge } from '../components/StatusBadge';
import { PriorityBadge } from '../components/PriorityBadge';
import { adminService } from '../services/adminService';
import { issueService } from '../services/issueService';
import { SlidersHorizontal, CheckCircle2, ShieldAlert, Edit2, Upload, AlertCircle } from 'lucide-react';

export const AdminIssues = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIssue, setSelectedIssue] = useState(null);
  
  // Status update modal state
  const [newStatus, setNewStatus] = useState('IN_PROGRESS');
  const [remarks, setRemarks] = useState('');
  const [resolutionFile, setResolutionFile] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  // Corrections state
  const [newCategory, setNewCategory] = useState('');
  const [newSeverity, setNewSeverity] = useState(50);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = () => {
    adminService.getAllIssues()
      .then(data => setIssues(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleOpenModal = (issue) => {
    setSelectedIssue(issue);
    setNewStatus(issue.status);
    setRemarks('');
    setResolutionFile(null);
    setNewCategory(issue.category);
    setNewSeverity(issue.severityScore);
    setError('');
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setError('');

    if (newStatus === 'REJECTED' && !remarks.trim()) {
      setError('Rejection reason is mandatory when rejecting a report.');
      return;
    }

    setUpdating(true);

    try {
      let resolutionImageUrl = null;
      if (resolutionFile) {
        const formData = new FormData();
        formData.append('file', resolutionFile);
        const uploadRes = await issueService.uploadImage(formData);
        resolutionImageUrl = uploadRes.imageUrl;
      }

      await adminService.updateStatus(selectedIssue.id, newStatus, remarks, resolutionImageUrl);
      setSelectedIssue(null);
      fetchIssues();
    } catch (err) {
      setError(err.response?.data?.message || 'Status update failed.');
    } finally {
      setUpdating(false);
    }
  };

  const handleCorrectCategory = async () => {
    try {
      await adminService.updateCategory(selectedIssue.id, newCategory);
      fetchIssues();
      setSelectedIssue(null);
    } catch (err) {
      alert('Category update failed.');
    }
  };

  const handleCorrectSeverity = async () => {
    try {
      await adminService.updateSeverity(selectedIssue.id, newSeverity);
      fetchIssues();
      setSelectedIssue(null);
    } catch (err) {
      alert('Severity update failed.');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Issue Management</h1>
          <p className="text-sm text-slate-500 mt-1">Review reported civic issues, correct AI classifications, update work status, and attach repair proof.</p>
        </div>

        {/* Issue Table */}
        {loading ? (
          <div className="py-16 text-center text-slate-500 text-sm">Loading admin issue catalog...</div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase border-b border-slate-200">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Issue Info</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Impact Score</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {issues.map((issue) => (
                  <tr key={issue.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-slate-500">#{issue.id}</td>
                    <td className="p-3">
                      <div className="flex items-center space-x-3">
                        <img src={issue.imageUrl} alt="" className="w-12 h-12 object-cover rounded-lg border flex-shrink-0" />
                        <div>
                          <p className="font-bold text-slate-900 text-sm">{issue.title}</p>
                          <p className="text-[11px] text-slate-400">By {issue.user?.name} • {new Date(issue.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 font-semibold text-slate-800">{issue.category}</td>
                    <td className="p-3 font-extrabold text-sky-700 text-sm">{issue.impactScore}/100</td>
                    <td className="p-3"><PriorityBadge priority={issue.priority} /></td>
                    <td className="p-3"><StatusBadge status={issue.status} /></td>
                    <td className="p-3">
                      <button
                        onClick={() => handleOpenModal(issue)}
                        className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-lg text-xs transition"
                      >
                        Manage Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Modal for Management */}
        {selectedIssue && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 space-y-6 p-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">Manage Issue #{selectedIssue.id}</h3>
                <button onClick={() => setSelectedIssue(null)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">✕ Close</button>
              </div>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Issue Preview Header */}
              <div className="flex items-start space-x-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <img src={selectedIssue.imageUrl} alt="" className="w-20 h-20 object-cover rounded-lg border flex-shrink-0" />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-sm text-slate-900">{selectedIssue.title}</p>
                  <p className="text-slate-600">{selectedIssue.description}</p>
                  <p className="text-slate-400">Current Category: <strong className="text-slate-800">{selectedIssue.category}</strong> | Impact Score: <strong className="text-sky-700">{selectedIssue.impactScore}/100</strong></p>
                </div>
              </div>

              {/* Section 1: Update Status */}
              <form onSubmit={handleStatusUpdate} className="space-y-4 border-b border-slate-100 pb-6">
                <h4 className="text-sm font-bold text-slate-800 flex items-center">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 mr-1.5" /> 1. Change Status & Remarks
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">New Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-900"
                    >
                      <option value="REPORTED">REPORTED (Pending)</option>
                      <option value="UNDER_REVIEW">UNDER REVIEW (Officer Verification)</option>
                      <option value="IN_PROGRESS">IN PROGRESS (Work Assigned)</option>
                      <option value="RESOLVED">RESOLVED (Fixed & Verified)</option>
                      <option value="REJECTED">REJECTED (Invalid Report)</option>
                    </select>
                  </div>

                  {newStatus === 'RESOLVED' && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Resolution Evidence Photo</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setResolutionFile(e.target.files[0])}
                        className="w-full text-xs text-slate-500"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Administrative Remarks</label>
                  <textarea
                    rows={2}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter work order ID, field officer notes, or rejection reason..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-medium"
                  />
                </div>

                <button
                  type="submit"
                  disabled={updating}
                  className="w-full py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-xl text-xs shadow transition disabled:opacity-50"
                >
                  {updating ? 'Updating Status...' : 'Apply Status Update & Log Audit Entry'}
                </button>
              </form>

              {/* Section 2: AI Corrections */}
              <div className="space-y-4 pt-2">
                <h4 className="text-sm font-bold text-slate-800 flex items-center">
                  <Edit2 className="w-4 h-4 text-amber-600 mr-1.5" /> 2. Administrative AI Corrections
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-semibold text-slate-700">Correct Category</label>
                    <div className="flex space-x-2">
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="flex-1 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                      >
                        <option value="POTHOLE">POTHOLE</option>
                        <option value="GARBAGE">GARBAGE</option>
                        <option value="WATER_LEAKAGE">WATER LEAKAGE</option>
                        <option value="STREETLIGHT">STREETLIGHT</option>
                        <option value="ROAD_DAMAGE">ROAD DAMAGE</option>
                        <option value="DRAINAGE">DRAINAGE</option>
                        <option value="OTHER">OTHER</option>
                      </select>
                      <button
                        type="button"
                        onClick={handleCorrectCategory}
                        className="px-3 py-1.5 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-500"
                      >
                        Save
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-semibold text-slate-700">Override Severity Score (0-100)</label>
                    <div className="flex space-x-2">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={newSeverity}
                        onChange={(e) => setNewSeverity(Number(e.target.value))}
                        className="w-24 p-2 bg-white border border-slate-300 rounded-lg text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleCorrectSeverity}
                        className="px-3 py-1.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500"
                      >
                        Recalculate
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
