import axios from 'axios';

// Use production URL or localhost for development
const API_BASE = import.meta.env.VITE_API_URL || 'https://api-imgtopdf.apiservicely.site/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the JWT token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const auth = {
    login: (email, password) => api.post('/auth/login', { email, password }),
    register: (name, email, password) => api.post('/auth/register', { name, email, password }),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    },
};

export const keys = {
    generate: () => api.post('/keys/generate'),
    get: () => api.get('/keys'),
};

export const subscription = {
    upgrade: (plan) => api.post('/subscription/upgrade', { plan }),
    getStatus: () => api.get('/subscription/status'),
};

export const convert = {
    // Direct fetch for conversion to handle blob response
    imageToPdf: async (apiKey, formData) => {
        const headers = {};
        if (apiKey) headers['x-api-key'] = apiKey;

        const token = localStorage.getItem('token');
        if (token && !apiKey) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const baseUrl = import.meta.env.VITE_API_URL || 'https://api-imgtopdf.apiservicely.site/api';
        const response = await fetch(`${baseUrl}/v1/convert`, {
            method: 'POST',
            headers: headers,
            body: formData,
        });

        if (response.status === 429) {
            throw new Error('Daily limit reached. Upgrade plan for more.');
        }

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Conversion failed');
        }

        return response.blob();
    },
};

export default api;
