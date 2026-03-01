import { useQuery } from '@tanstack/react-query';
import { categoriesService } from '@/services';
import { QUERY_KEYS } from '@/lib/constants';

export function useCategories(params?: { page?: number; limit?: number }) {
  return useQuery({
    queryKey: [...QUERY_KEYS.CATEGORIES, params],
    queryFn: () => categoriesService.getAll(params),
    staleTime: 1000 * 60 * 30,
  });
}

export function useCategory(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.CATEGORY(id),
    queryFn: () => categoriesService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 30,
  });
}

export function useCategorySubcategories(categoryId: string) {
  return useQuery({
    queryKey: [...QUERY_KEYS.SUBCATEGORIES, 'category', categoryId],
    queryFn: () => categoriesService.getSubcategories(categoryId),
    enabled: !!categoryId,
    staleTime: 1000 * 60 * 30,
  });
}
