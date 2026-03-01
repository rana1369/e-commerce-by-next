import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { SubcategoriesResponse } from '@/types';

export const subcategoriesService = {
  getAll: async (params?: { page?: number; limit?: number }): Promise<SubcategoriesResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.SUBCATEGORIES, { params });
    return response.data;
  },

  getById: async (id: string): Promise<{ data: SubcategoriesResponse['data'][0] }> => {
    const response = await apiClient.get(API_ENDPOINTS.SUBCATEGORY(id));
    return response.data;
  },
};

export default subcategoriesService;
