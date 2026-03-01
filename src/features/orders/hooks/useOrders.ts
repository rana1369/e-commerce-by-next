import { useQuery } from '@tanstack/react-query';
import { ordersService } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';
import { useCurrentUser } from '@/features/auth/hooks/useAuth';

export function useOrders() {
  const user = useCurrentUser();
  
  return useQuery({
    queryKey: QUERY_KEYS.ORDERS,
    queryFn: () => ordersService.getUserOrders(user?._id || ''),
    enabled: !!user?._id,
    staleTime: 1000 * 60 * 5,
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.ORDER(id),
    queryFn: () => ordersService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}
