import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }
  delete api.defaults.headers.common.Authorization;
}

export function getStoredToken(): string | null {
  return localStorage.getItem('token');
}

export function storeToken(token: string) {
  localStorage.setItem('token', token);
  setAuthToken(token);
}

export function clearToken() {
  localStorage.removeItem('token');
  setAuthToken(null);
}

const existingToken = getStoredToken();
if (existingToken) {
  setAuthToken(existingToken);
}
