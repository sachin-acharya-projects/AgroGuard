import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const predictionService = {
  predictDisease: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/predict', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  checkHealth: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
