import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { OrdersResponse, ShippingAddress } from '@/types';

export const ordersService = {
  getUserOrders: async (userId: string): Promise<OrdersResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.USER_ORDERS(userId));
    return response.data;
  },

  getById: async (id: string): Promise<{ data: OrdersResponse[0] }> => {
    const response = await apiClient.get(API_ENDPOINTS.ORDER(id));
    return response.data;
  },

  createCashOrder: async (cartId: string, shippingAddress: ShippingAddress): Promise<{ status: string; data: OrdersResponse[0] }> => {
    const response = await apiClient.post(API_ENDPOINTS.CASH_ORDER(cartId), {
      shippingAddress,
    });
    return response.data;
  },

  checkoutSession: async (cartId: string, shippingAddress: ShippingAddress): Promise<{ status: string; session: { url: string } }> => {
    const returnUrl = typeof window !== 'undefined' ? window.location.origin : '';
    const response = await apiClient.post(
      `${API_ENDPOINTS.CHECKOUT_SESSION(cartId)}?url=${returnUrl}`,
      { shippingAddress }
    );
    return response.data;
  },
};

export default ordersService;
