import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { productsService } from '@/services';
import { QUERY_KEYS, PAGINATION } from '@/lib/constants';
import type { ProductQueryParams } from '@/types';

export function useProducts(params?: ProductQueryParams) {
  return useQuery({
    queryKey: [...QUERY_KEYS.PRODUCTS, params],
    queryFn: () => productsService.getAll(params),
    staleTime: 1000 * 60 * 5,
  });
}

export function useInfiniteProducts(params?: Omit<ProductQueryParams, 'page'>) {
  return useInfiniteQuery({
    queryKey: [...QUERY_KEYS.PRODUCTS, 'infinite', params],
    queryFn: ({ pageParam = 1 }) =>
      productsService.getAll({ ...params, page: pageParam, limit: params?.limit || PAGINATION.DEFAULT_LIMIT }),
    getNextPageParam: (lastPage) => {
      if (lastPage.metadata?.nextPage) {
        return lastPage.metadata.nextPage;
      }
      return undefined;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 5,
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.PRODUCT(id),
    queryFn: () => productsService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
}

export function useProductSearch(keyword: string, params?: Omit<ProductQueryParams, 'keyword'>) {
  return useQuery({
    queryKey: [...QUERY_KEYS.PRODUCTS, 'search', keyword, params],
    queryFn: () => productsService.search(keyword, params),
    enabled: !!keyword && keyword.length >= 2,
    staleTime: 1000 * 60 * 5,
  });
}

export function useProductsByCategory(categoryId: string, params?: Omit<ProductQueryParams, 'category[in]'>) {
  return useQuery({
    queryKey: [...QUERY_KEYS.PRODUCTS, 'category', categoryId, params],
    queryFn: () => productsService.getByCategory(categoryId, params),
    enabled: !!categoryId,
    staleTime: 1000 * 60 * 5,
  });
}

export function useProductsByBrand(brandId: string, params?: Omit<ProductQueryParams, 'brand[in]'>) {
  return useQuery({
    queryKey: [...QUERY_KEYS.PRODUCTS, 'brand', brandId, params],
    queryFn: () => productsService.getByBrand(brandId, params),
    enabled: !!brandId,
    staleTime: 1000 * 60 * 5,
  });
}
