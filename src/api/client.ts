import axios from 'axios';
import { Platform } from 'react-native';

// On Android emulator, localhost maps to 10.0.2.2
// On iOS sim / web, localhost works directly
const getBaseURL = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:8000';
  }
  return 'http://localhost:8000';
};

export const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 30000, // 30s for generation endpoints
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.error) {
      return Promise.reject(new Error(error.response.data.error));
    }
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Please try again.'));
    }
    if (!error.response) {
      return Promise.reject(new Error('Cannot connect to server. Is the backend running?'));
    }
    return Promise.reject(error);
  },
);
