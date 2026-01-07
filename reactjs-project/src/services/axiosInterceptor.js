import axios from 'axios';
import { router } from '../router/router';
import { AppRoutes } from '../router/paths';

const api = axios.create({
  baseURL: String(import.meta.env.VITE_BaseURL),
  headers: {
    accept: 'text/plain',
    'Content-Type': 'application/json',
  },
});


api.interceptors.request.use(
  (config) => {
    let token = sessionStorage.getItem('token');
    if (!token && window.location.pathname !== AppRoutes.app) {
      router.navigate(AppRoutes.app);
      return Promise.reject('No token found');
    }

    config.headers['Authorization'] = `Bearer ${token}`;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


api.interceptors.response.use(
  (response) => {

    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      sessionStorage.clear();
      router.navigate(AppRoutes.app);
    } else if (error.response && error.response.data) {
      return Promise.reject(error.response.data);
    } else {
      return Promise.reject({ message: 'An unknown error occurred' });
    }
  }
);

export default api;
