import api from './api';

export const adminService = {
  getDashboardStats: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  getAllIssues: async () => {
    const response = await api.get('/admin/issues');
    return response.data;
  },

  updateStatus: async (id, status, remarks, resolutionImageUrl) => {
    const response = await api.patch(`/admin/issues/${id}/status`, { status, remarks, resolutionImageUrl });
    return response.data;
  },

  updateCategory: async (id, category) => {
    const response = await api.patch(`/admin/issues/${id}/category`, { category });
    return response.data;
  },

  updateSeverity: async (id, severityScore) => {
    const response = await api.patch(`/admin/issues/${id}/severity`, { severityScore });
    return response.data;
  },

  getDuplicates: async (radiusMeters = 150) => {
    const response = await api.get(`/admin/duplicates?radiusMeters=${radiusMeters}`);
    return response.data;
  },

  confirmDuplicate: async (id, duplicateOfId) => {
    const response = await api.post(`/admin/duplicates/${id}/confirm?duplicateOfId=${duplicateOfId}`);
    return response.data;
  },

  getAnalytics: async () => {
    const response = await api.get('/admin/analytics');
    return response.data;
  }
};
