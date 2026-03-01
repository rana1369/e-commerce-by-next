import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCookie } from 'cookies-next';
import toast from 'react-hot-toast';
import { addressesService, getErrorMessage } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';
import type { Address } from '@/types';

export function useAddresses() {
  const token = getCookie('token');
  
  return useQuery({
    queryKey: QUERY_KEYS.ADDRESSES,
    queryFn: () => addressesService.getAll(),
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
  });
}

export function useAddAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (address: Omit<Address, '_id'>) => addressesService.add(address),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ADDRESSES });
      toast.success('Address added successfully');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useRemoveAddress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (addressId: string) => addressesService.remove(addressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ADDRESSES });
      toast.success('Address removed');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
