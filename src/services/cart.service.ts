import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { CartResponse, AddToCartResponse } from '@/types';

export const cartService = {
  getCart: async (): Promise<CartResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.CART);
    return response.data;
  },

  addToCart: async (productId: string): Promise<AddToCartResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.CART, { productId });
    return response.data;
  },

  updateQuantity: async (productId: string, count: number): Promise<CartResponse> => {
    const response = await apiClient.put(API_ENDPOINTS.CART_ITEM(productId), { count });
    return response.data;
  },

  removeItem: async (productId: string): Promise<CartResponse> => {
    const response = await apiClient.delete(API_ENDPOINTS.CART_ITEM(productId));
    return response.data;
  },

  clearCart: async (): Promise<{ message: string }> => {
    const response = await apiClient.delete(API_ENDPOINTS.CART);
    return response.data;
  },
};

export default cartService;
