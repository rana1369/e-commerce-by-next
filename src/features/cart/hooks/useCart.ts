import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCookie } from 'cookies-next';
import toast from 'react-hot-toast';
import { cartService, getErrorMessage } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';

export function useCart() {
  const token = getCookie('token');
  
  return useQuery({
    queryKey: QUERY_KEYS.CART,
    queryFn: () => cartService.getCart(),
    enabled: !!token,
    staleTime: 1000 * 60,
    retry: 1,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => cartService.addToCart(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
      toast.success('Added to cart');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, count }: { productId: string; count: number }) =>
      cartService.updateQuantity(productId, count),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => cartService.removeItem(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
      toast.success('Removed from cart');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useClearCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => cartService.clearCart(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.CART });
      toast.success('Cart cleared');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useCartItemsCount() {
  const { data } = useCart();
  return data?.numOfCartItems || 0;
}
