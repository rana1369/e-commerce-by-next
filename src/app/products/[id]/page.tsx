'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { Heart, ShoppingCart, Minus, Plus, Share2, Truck, Shield, RotateCcw } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button, Breadcrumb, Rating, Skeleton, ErrorState } from '@/components/ui';
import { ProductCard } from '@/components/product';
import { useProduct, useProducts } from '@/features/products/hooks/useProducts';
import { useAddToCart } from '@/features/cart/hooks/useCart';
import { useAddToWishlist, useRemoveFromWishlist, useIsInWishlist } from '@/features/cart/hooks/useWishlist';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;

  const { data: productData, isLoading, isError, refetch } = useProduct(productId);
  const product = productData?.data;

  const { data: relatedProducts } = useProducts({
    'category[in]': product?.category?._id,
    limit: 4,
  });

  const addToCart = useAddToCart();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const isInWishlist = useIsInWishlist(productId);

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart.mutate(productId);
    }
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist.mutate(productId);
    } else {
      addToWishlist.mutate(productId);
    }
  };

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (isError || !product) {
    return (
      <div className="container-custom py-12">
        <ErrorState onRetry={refetch} />
      </div>
    );
  }

  const images = [product.imageCover, ...(product.images || [])];
  const hasDiscount = product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.priceAfterDiscount!) / product.price) * 100)
    : 0;

  return (
    <div className="bg-white dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb
          items={[
            { label: 'Products', href: '/products' },
            { label: product.category?.name || 'Category', href: `/products?category=${product.category?._id}` },
            { label: product.title },
          ]}
          className="mb-6"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary-100">
              <Image
                src={images[selectedImage]}
                alt={product.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {hasDiscount && (
                <span className="absolute left-4 top-4 rounded-lg bg-red-500 px-3 py-1 text-sm font-medium text-white">
                  -{discountPercent}% OFF
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all',
                      selectedImage === index
                        ? 'border-primary-600'
                        : 'border-transparent hover:border-secondary-300'
                    )}
                  >
                    <Image
                      src={image}
                      alt={`${product.title} - Image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              {product.brand && (
                <span className="text-sm font-medium text-primary-600">{product.brand.name}</span>
              )}
              <h1 className="mt-1 text-2xl font-bold text-secondary-900 lg:text-3xl dark:text-white">
                {product.title}
              </h1>
            </div>

            {product.ratingsAverage !== undefined && (
              <Rating
                value={product.ratingsAverage}
                count={product.ratingsQuantity}
                size="md"
                className="mb-4"
              />
            )}

            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(hasDiscount ? product.priceAfterDiscount! : product.price)}
              </span>
              {hasDiscount && (
                <span className="text-xl text-secondary-400 line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <p className="mb-6 text-secondary-600 dark:text-secondary-400">{product.description}</p>

            {/* Stock Status */}
            <div className="mb-6">
              {product.quantity > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600">
                  <span className="h-2 w-2 rounded-full bg-green-600" />
                  In Stock ({product.quantity} available)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-red-600">
                  <span className="h-2 w-2 rounded-full bg-red-600" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <div className="flex items-center rounded-lg border border-secondary-200 dark:border-secondary-700">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="flex h-12 w-12 items-center justify-center text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 dark:text-secondary-400 dark:hover:bg-secondary-800"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                  disabled={quantity >= product.quantity}
                  className="flex h-12 w-12 items-center justify-center text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 dark:text-secondary-400 dark:hover:bg-secondary-800"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={product.quantity === 0 || addToCart.isPending}
                isLoading={addToCart.isPending}
                size="lg"
                className="flex-1"
                leftIcon={!addToCart.isPending && <ShoppingCart className="h-5 w-5" />}
              >
                {product.quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={handleToggleWishlist}
                className={cn(isInWishlist && 'text-red-500')}
              >
                <Heart className={cn('h-5 w-5', isInWishlist && 'fill-current')} />
              </Button>

              <Button variant="secondary" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="space-y-3 rounded-lg bg-secondary-50 p-4 dark:bg-secondary-800">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  Free delivery on orders over $50
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  Secure checkout with SSL encryption
                </span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="h-5 w-5 text-primary-600" />
                <span className="text-sm text-secondary-600 dark:text-secondary-400">
                  Easy 30-day returns
                </span>
              </div>
            </div>

            {/* Product Details */}
            <div className="mt-6 border-t border-secondary-200 pt-6 dark:border-secondary-700">
              <h3 className="mb-4 font-semibold text-secondary-900 dark:text-white">Product Details</h3>
              <dl className="space-y-2 text-sm">
                {product.category && (
                  <div className="flex">
                    <dt className="w-32 text-secondary-500">Category:</dt>
                    <dd className="text-secondary-900 dark:text-white">{product.category.name}</dd>
                  </div>
                )}
                {product.brand && (
                  <div className="flex">
                    <dt className="w-32 text-secondary-500">Brand:</dt>
                    <dd className="text-secondary-900 dark:text-white">{product.brand.name}</dd>
                  </div>
                )}
                {product.sold !== undefined && (
                  <div className="flex">
                    <dt className="w-32 text-secondary-500">Sold:</dt>
                    <dd className="text-secondary-900 dark:text-white">{product.sold} units</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts && relatedProducts.data.length > 1 && (
          <section className="mt-16">
            <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">
              Related Products
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.data
                .filter((p) => p._id !== productId)
                .slice(0, 4)
                .map((relatedProduct) => (
                  <ProductCard key={relatedProduct._id} product={relatedProduct} />
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function ProductDetailSkeleton() {
  return (
    <div className="container-custom py-6">
      <Skeleton className="mb-6 h-5 w-64" />
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-20 rounded-lg" />
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-10 w-40" />
          <Skeleton className="h-24 w-full" />
          <div className="flex gap-4">
            <Skeleton className="h-12 w-32" />
            <Skeleton className="h-12 flex-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
