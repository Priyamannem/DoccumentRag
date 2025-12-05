import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_BASE_URL}/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

export const askQuestion = async (query, topK = 3) => {
    const response = await api.post('/ask', {
        query,
        top_k: topK,
    });

    return response.data;
};

export const getStats = async () => {
    const response = await api.get('/stats');
    return response.data;
};

export const resetDatabase = async () => {
    const response = await api.delete('/reset');
    return response.data;
};

export const checkHealth = async () => {
    const response = await api.get('/');
    return response.data;
};

export default api;
