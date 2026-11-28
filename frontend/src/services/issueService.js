import api from './api';

export const issueService = {
  createIssue: async (issueData) => {
    const response = await api.post('/issues', issueData);
    return response.data;
  },

  getAllIssues: async () => {
    const response = await api.get('/issues');
    return response.data;
  },

  getMyIssues: async () => {
    const response = await api.get('/issues/my');
    return response.data;
  },

  getIssueById: async (id) => {
    const response = await api.get(`/issues/${id}`);
    return response.data;
  },

  voteIssue: async (id) => {
    const response = await api.post(`/issues/${id}/vote`);
    return response.data;
  },

  analyzeImage: async (formData) => {
    const response = await api.post('/ai/analyze', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  uploadImage: async (formData) => {
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};
