import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type { AddressesResponse, AddAddressResponseSchema, Address } from '@/types';

export const addressesService = {
  getAll: async (): Promise<AddressesResponse> => {
    const response = await apiClient.get(API_ENDPOINTS.ADDRESSES);
    return response.data;
  },

  add: async (address: Omit<Address, '_id'>): Promise<typeof AddAddressResponseSchema> => {
    const response = await apiClient.post(API_ENDPOINTS.ADDRESSES, address);
    return response.data;
  },

  remove: async (addressId: string): Promise<AddressesResponse> => {
    const response = await apiClient.delete(API_ENDPOINTS.ADDRESS(addressId));
    return response.data;
  },
};

export default addressesService;
