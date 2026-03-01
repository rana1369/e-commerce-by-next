import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { ProductsResponse, ProductResponse, ProductQueryParams } from '@/types';

export const productsService = {
  getAll: async (params?: ProductQueryParams): Promise<ProductsResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS, { params });
    return response.data;
  },

  getById: async (id: string): Promise<ProductResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCT(id));
    return response.data;
  },

  search: async (keyword: string, params?: Omit<ProductQueryParams, 'keyword'>): Promise<ProductsResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS, {
      params: { keyword, ...params },
    });
    return response.data;
  },

  getByCategory: async (categoryId: string, params?: Omit<ProductQueryParams, 'category[in]'>): Promise<ProductsResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS, {
      params: { 'category[in]': categoryId, ...params },
    });
    return response.data;
  },

  getByBrand: async (brandId: string, params?: Omit<ProductQueryParams, 'brand[in]'>): Promise<ProductsResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.PRODUCTS, {
      params: { 'brand[in]': brandId, ...params },
    });
    return response.data;
  },
};

export default productsService;
