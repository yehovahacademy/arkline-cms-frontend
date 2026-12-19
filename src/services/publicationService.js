import api from './api';

const publicationService = {
  getAll: (params = {}) => api.get('/publications', { params }).then((r) => r.data),
  getById: (id) => api.get(`/publications/${id}`).then((r) => r.data),
  create: (payload) => api.post('/publications', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/publications/${id}`, payload).then((r) => r.data),
  remove: (id) => api.delete(`/publications/${id}`).then((r) => r.data),
};

export default publicationService;
