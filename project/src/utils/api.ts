import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nutrilink_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    role?: string;
    userType?: string;
    location?: unknown;
  }) => {
    const response = await api.post('/auth/register', userData);
    if (response.data.success) {
      localStorage.setItem('nutrilink_token', response.data.data.token);
      localStorage.setItem('nutrilink_user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post('/auth/login', credentials);
    if (response.data.success) {
      localStorage.setItem('nutrilink_token', response.data.data.token);
      localStorage.setItem('nutrilink_user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('nutrilink_token');
    localStorage.removeItem('nutrilink_user');
  }
};

// Donation API
export const donationAPI = {
  create: async (donationData: {
    foodItem: string;
    quantity: string;
    category: string;
    tags?: string[];
    expiryDate: string;
    pickupAddress: string;
    location: {
      coordinates: number[];
    };
    photos?: string[];
  }) => {
    const response = await api.post('/donations', donationData);
    return response.data;
  },

  getAll: async () => {
    const response = await api.get('/donations');
    return response.data;
  },

  getNearby: async (lat: number, lng: number) => {
    const response = await api.get(`/donations?near=${lat},${lng}`);
    return response.data;
  },

  getMyDonations: async () => {
    const response = await api.get('/donations/my-donations');
    return response.data;
  },

  update: async (id: string, updateData: {
    foodItem?: string;
    quantity?: string;
    category?: string;
    expiryDate?: string;
    pickupAddress?: string;
    location?: {
      coordinates: number[];
    };
    photos?: string[];
    status?: string;
  }) => {
    const response = await api.put(`/donations/${id}`, updateData);
    return response.data;
  },

  delete: async (id: string, deleteReason: string) => {
    const response = await api.delete(`/donations/${id}`, {
      data: { deleteReason }
    });
    return response.data;
  },

  claim: async (id: string) => {
    const response = await api.post(`/donations/${id}/claim`);
    return response.data;
  }
};

// Scan API
export const scanAPI = {
  scanFood: async (imageFile: File) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await api.post('/scan', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  getHistory: async (userId: string) => {
    const response = await api.get(`/scan/history/${userId}`);
    return response.data;
  },

  getDetails: async (scanId: string) => {
    const response = await api.get(`/scan/${scanId}`);
    return response.data;
  }
};

export default api;
