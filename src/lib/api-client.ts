'use client';

import axios from 'axios';
import { mockStore } from './mockAdapter';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Attach JWT bearer token to every request
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle 401 responses and fallback to MockStore when backend is unreachable or offline
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isNetworkOrNotFound =
      !error.response ||
      error.response.status === 404 ||
      error.response.status >= 500 ||
      error.code === 'ECONNABORTED';

    if (isNetworkOrNotFound && error.config) {
      const mockResult = mockStore.handle(error.config);
      if (mockResult) {
        if (mockResult.status >= 200 && mockResult.status < 300) {
          return Promise.resolve({
            data: mockResult.data,
            status: mockResult.status,
            statusText: 'OK',
            headers: {},
            config: error.config,
          });
        }
        return Promise.reject({
          response: {
            data: mockResult.data,
            status: mockResult.status,
            statusText: 'Mock Error',
          },
          config: error.config,
        });
      }
    }

    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Typed Domain API Clients
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),

  getMe: () => api.get('/auth/me'),

  updateProfile: (data: {
    name: string;
    email: string;
    mobile?: string | null;
    currentPassword?: string;
    newPassword?: string;
  }) => api.put('/auth/profile', data),
};

export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
};

export const customersApi = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    type?: string;
  }) => api.get('/customers', { params }),

  getById: (id: number) => api.get(`/customers/${id}`),

  create: (data: any) => api.post('/customers', data),

  update: (id: number, data: any) => api.put(`/customers/${id}`, data),

  addNote: (id: number, note: string) =>
    api.post(`/customers/${id}/notes`, { note }),
};

export const productsApi = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    lowStock?: boolean;
  }) => api.get('/products', { params }),

  getById: (id: number) => api.get(`/products/${id}`),

  create: (data: any) => api.post('/products', data),

  update: (id: number, data: any) => api.put(`/products/${id}`, data),

  getStockMovements: (
    productId: number,
    params?: { page?: number; limit?: number }
  ) => api.get(`/products/${productId}/stock-movements`, { params }),
};

export const stockApi = {
  createMovement: (data: {
    product_id: number;
    quantity: number;
    movement_type: 'IN' | 'OUT';
    reason: string;
  }) => api.post('/stock/movement', data),

  getAll: (params?: { page?: number; limit?: number }) =>
    api.get('/stock/movements', { params }),
};

export const ordersApi = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
  }) => api.get('/orders', { params }),

  getById: (id: number) => api.get(`/orders/${id}`),

  create: (data: {
    customer_id: number;
    status: string;
    items: { product_id: number; quantity: number }[];
  }) => api.post('/orders', data),

  updateStatus: (id: number, status: string) =>
    api.put(`/orders/${id}/status`, { status }),
};

export default api;
