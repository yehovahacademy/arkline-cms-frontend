import api from './api';

const mediaService = {
  getAll: (params = {}) => api.get('/media', { params }).then((r) => r.data),

  upload(file, onProgress) {
    const formData = new FormData();
    formData.append('file', file);
    return api
      .post('/media', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => onProgress?.(Math.round((e.loaded * 100) / (e.total || 1))),
      })
      .then((r) => r.data);
  },

  remove: (id) => api.delete(`/media/${id}`).then((r) => r.data),
};

export default mediaService;
