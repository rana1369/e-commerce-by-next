import { useQuery } from '@tanstack/react-query';
import { brandsService } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';

export function useBrands(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: [...QUERY_KEYS.BRANDS, params],
    queryFn: () => brandsService.getAll(params),
    staleTime: 1000 * 60 * 30,
  });
}

export function useBrand(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.BRAND(id),
    queryFn: () => brandsService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 30,
  });
}
