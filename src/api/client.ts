import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// Laravel backend base URL. Set VITE_API_URL in your .env file, e.g.:
// VITE_API_URL=https://api.djgomusic.az/api
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Origin (scheme + host + port) of the Laravel backend, derived from
// API_BASE_URL, e.g. 'http://localhost:8000' from 'http://localhost:8000/api'.
// Used to turn a relative storage path (e.g. '/storage/photos/x.jpg') into a
// full URL if the API ever returns one instead of an absolute URL.
const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

export const resolveMediaUrl = (url: string | null | undefined): string | null => {
  if (!url) return null;
  if (/^https?:\/\//i.test(url)) return url;
  return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
};

export const AUTH_TOKEN_STORAGE_KEY = 'dj_auth_token';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
  withCredentials: true, // needed for Laravel Sanctum cookie-based auth
});

// Attach the bearer token (if present) to every outgoing request.
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize Laravel error responses (422 validation errors, 401, 500, etc.)
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
    }
    return Promise.reject(error);
  }
);

export default apiClient;
