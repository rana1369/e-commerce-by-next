import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ordersService, getErrorMessage } from '@/services';
import { QUERY_KEYS, ROUTES } from '@/lib/constants';
import type { ShippingAddress } from '@/types';

export function useCreateCashOrder() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cartId, shippingAddress }: { cartId: string; shippingAddress: ShippingAddress }) =>
      ordersService.createCashOrder(cartId, shippingAddress),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.ORDERS });
      toast.success('Order placed successfully!');
      router.push(ROUTES.ORDERS);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useCheckoutSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ cartId, shippingAddress }: { cartId: string; shippingAddress: ShippingAddress }) =>
      ordersService.checkoutSession(cartId, shippingAddress),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
      if (data.session?.url) {
        window.location.href = data.session.url;
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}
