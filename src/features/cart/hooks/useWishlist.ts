import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCookie } from 'cookies-next';
import toast from 'react-hot-toast';
import { wishlistService, getErrorMessage } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';

export function useWishlist() {
  const token = getCookie('token');
  
  return useQuery({
    queryKey: QUERY_KEYS.WISHLIST,
    queryFn: () => wishlistService.getWishlist(),
    enabled: !!token,
    staleTime: 1000 * 60,
    retry: 1,
  });
}

export function useAddToWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => wishlistService.addToWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WISHLIST });
      toast.success('Added to wishlist');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useRemoveFromWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => wishlistService.removeFromWishlist(productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.WISHLIST });
      toast.success('Removed from wishlist');
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useIsInWishlist(productId: string): boolean {
  const { data } = useWishlist();
  
  if (!data?.data) return false;
  
  return data.data.some((product) => product._id === productId);
}

export function useWishlistCount() {
  const { data } = useWishlist();
  return data?.count || 0;
}
