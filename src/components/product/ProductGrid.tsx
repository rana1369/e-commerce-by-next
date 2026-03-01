import { cn } from '@/lib/utils';
import { ProductCard } from './ProductCard';
import { ProductGridSkeleton, EmptyState, ErrorState } from '@/components/ui';
import { Package } from 'lucide-react';
import type { Product } from '@/types';

interface ProductGridProps {
  products?: Product[];
  isLoading?: boolean;
  isError?: boolean;
  onRetry?: () => void;
  emptyMessage?: string;
  columns?: 2 | 3 | 4;
  className?: string;
}

export function ProductGrid({
  products,
  isLoading,
  isError,
  onRetry,
  emptyMessage = 'No products found',
  columns = 4,
  className,
}: ProductGridProps) {
  if (isLoading) {
    return <ProductGridSkeleton count={8} />;
  }

  if (isError) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title={emptyMessage}
        description="Try adjusting your filters or search terms"
        action={{
          label: 'Browse All Products',
          href: '/products',
        }}
      />
    );
  }

  const columnClasses = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-4', columnClasses[columns], className)}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
