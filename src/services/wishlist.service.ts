import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { WishlistResponse, AddToWishlistResponse, RemoveFromWishlistResponse } from '@/types';

export const wishlistService = {
  getWishlist: async (): Promise<WishlistResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.WISHLIST);
    return response.data;
  },

  addToWishlist: async (productId: string): Promise<AddToWishlistResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.WISHLIST, { productId });
    return response.data;
  },

  removeFromWishlist: async (productId: string): Promise<RemoveFromWishlistResponse> => {
    const response = await apiClient.delete(API_ENDPOINTS.WISHLIST_ITEM(productId));
    return response.data;
  },
};

export default wishlistService;
