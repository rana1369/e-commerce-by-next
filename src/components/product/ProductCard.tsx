'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { ROUTES } from '@/lib/constants';
import { Rating, Button } from '@/components/ui';
import { useAddToCart } from '@/features/cart/hooks/useCart';
import { useAddToWishlist, useRemoveFromWishlist, useIsInWishlist } from '@/features/cart/hooks/useWishlist';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const addToCart = useAddToCart();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const isInWishlist = useIsInWishlist(product._id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart.mutate(product._id);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInWishlist) {
      removeFromWishlist.mutate(product._id);
    } else {
      addToWishlist.mutate(product._id);
    }
  };

  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.priceAfterDiscount!) / product.price) * 100)
    : 0;

  return (
    <div className={cn('card group relative', className)}>
      {/* Badges */}
      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
        {hasDiscount && (
          <span className="rounded bg-red-500 px-2 py-0.5 text-xs font-medium text-white">
            -{discountPercent}%
          </span>
        )}
        {product.quantity === 0 && (
          <span className="rounded bg-secondary-500 px-2 py-0.5 text-xs font-medium text-white">
            Out of Stock
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        className={cn(
          'absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition-all hover:scale-110',
          isInWishlist ? 'text-red-500' : 'text-secondary-400 hover:text-red-500'
        )}
        aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <Heart className={cn('h-4 w-4', isInWishlist && 'fill-current')} />
      </button>

      {/* Image */}
      <Link href={ROUTES.PRODUCT_DETAIL(product._id)} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-secondary-100">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          
          {/* Quick View Button */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/20 group-hover:opacity-100">
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-secondary-900 shadow-md">
              <Eye className="h-3 w-3" />
              Quick View
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="mt-3">
          {product.category && (
            <p className="text-xs text-primary-600">{product.category.name}</p>
          )}
          <h3 className="mt-1 line-clamp-2 text-sm font-medium text-secondary-900 dark:text-white">
            {product.title}
          </h3>
          
          {product.ratingsAverage !== undefined && (
            <Rating
              value={product.ratingsAverage}
              count={product.ratingsQuantity}
              size="sm"
              className="mt-1"
            />
          )}

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-primary-600">
                {formatPrice(hasDiscount ? product.priceAfterDiscount! : product.price)}
              </span>
              {hasDiscount && (
                <span className="text-sm text-secondary-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <Button
        onClick={handleAddToCart}
        disabled={product.quantity === 0 || addToCart.isPending}
        isLoading={addToCart.isPending}
        size="sm"
        className="mt-3 w-full"
        leftIcon={!addToCart.isPending && <ShoppingCart className="h-4 w-4" />}
      >
        {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
      </Button>
    </div>
  );
}
