import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', timeout: 45000 });
api.interceptors.request.use(config => {
  const token = localStorage.getItem('campuspulse_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(response => response, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem('campuspulse_token');
    if (window.location.pathname.startsWith('/app')) window.location.assign('/login');
  }
  return Promise.reject(error);
});
export const messageOf = error => error.response?.data?.message || 'Could not connect to CampusPulse. Check that the backend is running.';
export default api;
