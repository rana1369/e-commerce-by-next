import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { BrandsResponse, BrandResponse } from '@/types';

export const brandsService = {
  getAll: async (params?: { page?: number; limit?: number }): Promise<BrandsResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.BRANDS, { params });
    return response.data;
  },

  getById: async (id: string): Promise<BrandResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.BRAND(id));
    return response.data;
  },
};

export default brandsService;
