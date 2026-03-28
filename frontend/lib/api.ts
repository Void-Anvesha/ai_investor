import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Signal API
export const signalsAPI = {
  getAll: async (limit = 5) => {
    const response = await apiClient.get(`/api/signals`, { params: { limit } });
    return response.data;
  },

  getBySymbol: async (symbol: string) => {
    const response = await apiClient.get(`/api/signals/${symbol}`);
    return response.data;
  },
};

// Portfolio API
export const portfolioAPI = {
  analyze: async (holdings: Array<{ symbol: string; qty: number; buy_price: number }>) => {
    const response = await apiClient.post('/api/portfolio/analyze', {
      holdings,
    });
    return response.data;
  },
};

// Stocks API
export const stocksAPI = {
  getAll: async () => {
    const response = await apiClient.get('/api/all-stocks');
    return response.data;
  },
};

// Backtesting API
export const backtestingAPI = {
  getResults: async () => {
    const response = await apiClient.get('/api/backtesting');
    return response.data;
  },
};

// Demo API
export const demoAPI = {
  getDemoData: async () => {
    const response = await apiClient.get('/api/demo-data');
    return response.data;
  },
};

// Health check
export const health = {
  check: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },
};

export default apiClient;
