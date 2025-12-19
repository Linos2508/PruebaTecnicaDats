import axios from 'axios';
import { Campaign, CampaignDetail } from '../types/campaign';

const API_URL = 'http://localhost:8000';

// Create axios instance with custom config
const api = axios.create({
    baseURL: API_URL,
    timeout: 5000,
});

// Add request interceptor for debugging
api.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => {
        console.error('Request error:', error);
        return Promise.reject(error);
    }
);

// Add response interceptor for debugging
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        console.error('Response error:', error);
        return Promise.reject(error);
    }
);

export const getCampaigns = async (
    page: number,
    pageSize: number,
    tipoCampania?: string,
    startDate?: string,
    endDate?: string,
): Promise<{ data: Campaign[]; total: number }> => {
    const skip = page * pageSize;
    const params = new URLSearchParams({
        skip: skip.toString(),
        limit: pageSize.toString(),
        ...(tipoCampania && { tipo_campania: tipoCampania }),
        ...(startDate && {start_date: startDate}),
        ...(endDate && {end_date: endDate})
    });

    try {
        const response = await api.get(`/campaigns/?${params}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching campaigns:', error);
        throw error;
    }
};

export const getCampaignDetail = async (campaignId: string): Promise<CampaignDetail> => {
    const response = await axios.get(`${API_URL}/campaigns/${campaignId}`);
    return response.data;
};