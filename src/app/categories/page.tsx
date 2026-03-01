'use client';

import { Breadcrumb, CategoryGridSkeleton, ErrorState } from '@/components/ui';
import { CategoryCard } from '@/components/product';
import { useCategories } from '@/features/products/hooks/useCategories';

export default function CategoriesPage() {
  const { data, isLoading, isError, refetch } = useCategories({ limit: 50 });

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Categories' }]} className="mb-6" />

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Shop by Categories
          </h1>
          <p className="mt-1 text-secondary-600 dark:text-secondary-400">
            Browse our wide selection of fresh products by category
          </p>
        </div>

        {isLoading ? (
          <CategoryGridSkeleton count={12} />
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {data?.data.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
