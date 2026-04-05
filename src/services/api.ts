import axios from 'axios'

const API_BASE_URL = (typeof process !== 'undefined' && process.env?.REACT_APP_API_URL) || 'http://localhost:3000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string) =>
    apiClient.post('/auth/register', { email, password, name }),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get('/auth/me'),
  refreshToken: () => apiClient.post('/auth/refresh'),
}

export const toolsService = {
  getAll: () => apiClient.get('/tools'),
  getById: (id: string) => apiClient.get(`/tools/${id}`),
  getCategories: () => apiClient.get('/tools/categories'),
  search: (query: string) => apiClient.get('/tools/search', { params: { q: query } }),
  useTool: (toolId: string, params: any) =>
    apiClient.post(`/tools/${toolId}/use`, params),
}

export const subscriptionService = {
  getCurrentSubscription: () => apiClient.get('/subscriptions/current'),
  getPlans: () => apiClient.get('/subscriptions/plans'),
  upgradePlan: (planId: string) =>
    apiClient.post('/subscriptions/upgrade', { planId }),
  cancelSubscription: () => apiClient.post('/subscriptions/cancel'),
}

export const usageService = {
  getUsageHistory: (limit: number = 50) =>
    apiClient.get('/usage/history', { params: { limit } }),
  getCreditsRemaining: () => apiClient.get('/usage/credits'),
  getUsageStats: () => apiClient.get('/usage/stats'),
}

export const paymentService = {
  createPaymentIntent: (amount: number, planId: string) =>
    apiClient.post('/payments/create-intent', { amount, planId }),
  confirmPayment: (paymentIntentId: string) =>
    apiClient.post('/payments/confirm', { paymentIntentId }),
  getPaymentHistory: () => apiClient.get('/payments/history'),
}

export default apiClient
