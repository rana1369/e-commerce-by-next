import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { CategoriesResponse, CategoryResponse, SubcategoriesResponse } from '@/types';

export const categoriesService = {
  getAll: async (params?: { page?: number; limit?: number }): Promise<CategoriesResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.CATEGORIES, { params });
    return response.data;
  },

  getById: async (id: string): Promise<CategoryResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.CATEGORY(id));
    return response.data;
  },

  getSubcategories: async (categoryId: string): Promise<SubcategoriesResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.SUBCATEGORIES_OF_CATEGORY(categoryId));
    return response.data;
  },
};

export default categoriesService;
