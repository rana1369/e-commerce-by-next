'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Button, Breadcrumb, EmptyState, ErrorState, Rating, Skeleton } from '@/components/ui';
import { useWishlist, useRemoveFromWishlist } from '@/features/cart/hooks/useWishlist';
import { useAddToCart } from '@/features/cart/hooks/useCart';
import { ROUTES } from '@/lib/constants';

export default function WishlistPage() {
  const { data, isLoading, isError, refetch } = useWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const addToCart = useAddToCart();

  const wishlistItems = data?.data || [];

  const handleRemove = (productId: string) => {
    removeFromWishlist.mutate(productId);
  };

  const handleAddToCart = (productId: string) => {
    addToCart.mutate(productId);
  };

  if (isLoading) {
    return <WishlistSkeleton />;
  }

  if (isError) {
    return (
      <div className="container-custom py-12">
        <ErrorState onRetry={refetch} />
      </div>
    );
  }

  if (!wishlistItems.length) {
    return (
      <div className="container-custom py-12">
        <Breadcrumb items={[{ label: 'Wishlist' }]} className="mb-6" />
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save items you love by clicking the heart icon on products."
          action={{
            label: 'Browse Products',
            href: ROUTES.PRODUCTS,
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Wishlist' }]} className="mb-6" />

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">My Wishlist</h1>
            <p className="mt-1 text-secondary-600 dark:text-secondary-400">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((product) => (
            <div
              key={product._id}
              className="card group relative overflow-hidden"
            >
              <button
                onClick={() => handleRemove(product._id)}
                className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition-transform hover:scale-110"
                aria-label="Remove from wishlist"
              >
                <Trash2 className="h-4 w-4" />
              </button>

              <Link href={ROUTES.PRODUCT_DETAIL(product._id)} className="block">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary-100">
                  <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>

                <div className="mt-3">
                  {product.category && (
                    <p className="text-xs text-primary-600">{product.category.name}</p>
                  )}
                  <h3 className="mt-1 line-clamp-2 text-sm font-medium text-secondary-900 dark:text-white">
                    {product.title}
                  </h3>

                  {product.ratingsAverage !== undefined && (
                    <Rating value={product.ratingsAverage} count={product.ratingsQuantity} size="sm" className="mt-1" />
                  )}

                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-semibold text-primary-600">
                      {formatPrice(product.priceAfterDiscount || product.price)}
                    </span>
                    {product.priceAfterDiscount && product.priceAfterDiscount < product.price && (
                      <span className="text-sm text-secondary-400 line-through">{formatPrice(product.price)}</span>
                    )}
                  </div>
                </div>
              </Link>

              <Button
                onClick={() => handleAddToCart(product._id)}
                disabled={product.quantity === 0 || addToCart.isPending}
                isLoading={addToCart.isPending}
                size="sm"
                className="mt-3 w-full"
                leftIcon={!addToCart.isPending && <ShoppingCart className="h-4 w-4" />}
              >
                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function WishlistSkeleton() {
  return (
    <div className="container-custom py-6">
      <Skeleton className="mb-6 h-5 w-24" />
      <div className="mb-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-2 h-5 w-32" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="mt-3 space-y-2">
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-5 w-1/4" />
            </div>
            <Skeleton className="mt-3 h-9 w-full rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}
