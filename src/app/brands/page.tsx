'use client';

import { Breadcrumb, Skeleton, ErrorState } from '@/components/ui';
import { BrandCard } from '@/components/product';
import { useBrands } from '@/features/products/hooks/useBrands';

export default function BrandsPage() {
  const { data, isLoading, isError, refetch } = useBrands({ limit: 50 });

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Brands' }]} className="mb-6" />

        <div className="mb-8">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Our Partner Brands
          </h1>
          <p className="mt-1 text-secondary-600 dark:text-secondary-400">
            Discover quality products from our trusted brand partners
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="card flex flex-col items-center p-6">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="mt-3 h-4 w-20" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {data?.data.map((brand) => (
              <BrandCard key={brand._id} brand={brand} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
