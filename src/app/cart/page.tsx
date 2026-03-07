'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, ShoppingBag, ArrowRight, Minus, Plus, Tag, Truck, ShieldCheck } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Button, Breadcrumb, EmptyState, ErrorState, Skeleton, Rating } from '@/components/ui';
import { useCart, useUpdateCartItem, useRemoveCartItem, useClearCart } from '@/features/cart/hooks/useCart';
import { ROUTES } from '@/lib/constants';

export default function CartPage() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useCart();
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();
  const clearCart = useClearCart();

  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

  const cart = data?.data;
  const cartItems = cart?.products || [];
  const subtotal = cart?.totalCartPrice || 0;
  const discount = appliedCoupon?.discount || 0;
  const tax = Math.round(subtotal * 0.08 * 100) / 100; // 8% tax
  const total = subtotal - discount + tax;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'FRESH20') {
      setAppliedCoupon({ code: 'FRESH20', discount: Math.round(subtotal * 0.2 * 100) / 100 });
    }
  };

  const handleUpdateQuantity = (productId: string, count: number) => {
    if (count < 1) return;
    updateCartItem.mutate({ productId, count });
  };

  const handleRemoveItem = (productId: string) => {
    removeCartItem.mutate(productId);
  };

  const handleClearCart = () => {
    if (confirm('Are you sure you want to clear your cart?')) {
      clearCart.mutate();
    }
  };

  if (isLoading) {
    return <CartSkeleton />;
  }

  if (isError) {
    return (
      <div className="container-custom py-12">
        <ErrorState onRetry={refetch} />
      </div>
    );
  }

  if (!cartItems.length) {
    return (
      <div className="container-custom py-12">
        <Breadcrumb items={[{ label: 'Shopping Cart' }]} className="mb-6" />
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything to your cart yet."
          action={{
            label: 'Start Shopping',
            href: ROUTES.PRODUCTS,
          }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Shopping Cart' }]} className="mb-6" />

        <h1 className="mb-6 text-2xl font-bold text-secondary-900 dark:text-white">
          Shopping Cart
        </h1>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="rounded-xl bg-white p-4 shadow-sm lg:p-6 dark:bg-secondary-800">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-secondary-600 dark:text-secondary-400">
                  {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClearCart}
                  className="text-red-600 hover:text-red-700"
                >
                  Clear Cart
                </Button>
              </div>

              <div className="divide-y divide-secondary-200 dark:divide-secondary-700">
                {cartItems.map((item) => (
                  <div key={item._id} className="flex gap-4 py-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary-100">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between">
                        <div>
                          <Link
                            href={ROUTES.PRODUCT_DETAIL(item.product._id)}
                            className="font-medium text-secondary-900 hover:text-primary-600 dark:text-white"
                          >
                            {item.product.title}
                          </Link>
                          {item.product.category && (
                            <p className="text-sm text-secondary-500">{item.product.category.name}</p>
                          )}
                          {item.product.ratingsAverage && (
                            <div className="mt-1 flex items-center gap-1">
                              <Rating value={item.product.ratingsAverage} size="sm" />
                              <span className="text-xs text-secondary-500">
                                ({item.product.ratingsQuantity})
                              </span>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => handleRemoveItem(item.product._id)}
                          className="text-red-400 hover:text-red-500"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-lg border border-secondary-200 dark:border-secondary-700">
                          <button
                            onClick={() => handleUpdateQuantity(item.product._id, item.count - 1)}
                            disabled={item.count <= 1 || updateCartItem.isPending}
                            className="flex h-8 w-8 items-center justify-center text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 dark:text-secondary-400 dark:hover:bg-secondary-700"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium">{item.count}</span>
                          <button
                            onClick={() => handleUpdateQuantity(item.product._id, item.count + 1)}
                            disabled={updateCartItem.isPending}
                            className="flex h-8 w-8 items-center justify-center text-secondary-600 hover:bg-secondary-50 disabled:opacity-50 dark:text-secondary-400 dark:hover:bg-secondary-700"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold text-primary-600">
                            {formatPrice(item.price * item.count)}
                          </p>
                          {item.count > 1 && (
                            <p className="text-xs text-secondary-400 line-through">
                              {formatPrice(item.price * item.count * 1.1)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Apply Coupon */}
            <div className="mt-4 rounded-xl bg-white p-4 shadow-sm lg:p-6 dark:bg-secondary-800">
              <h3 className="mb-3 font-semibold text-secondary-900 dark:text-white">Apply Coupon</h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Enter coupon code"
                  className="flex-1 rounded-lg border border-secondary-200 px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-700"
                />
                <Button onClick={handleApplyCoupon}>Apply</Button>
              </div>
              {appliedCoupon && (
                <div className="mt-3 flex items-center justify-between rounded-lg bg-primary-50 px-4 py-2 dark:bg-primary-900/20">
                  <div className="flex items-center gap-2 text-sm text-primary-700 dark:text-primary-300">
                    <Tag className="h-4 w-4" />
                    {appliedCoupon.code} Applied
                  </div>
                  <span className="font-medium text-primary-600">-{formatPrice(appliedCoupon.discount)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-4">
              <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
                <h2 className="mb-4 text-lg font-semibold text-secondary-900 dark:text-white">
                  Order Summary
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-400">
                      Subtotal ({cartItems.length} items)
                    </span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-400">Shipping</span>
                    <span className="font-medium text-green-600">Free</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600 dark:text-secondary-400">Discount ({appliedCoupon.code})</span>
                      <span className="font-medium text-green-600">-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary-600 dark:text-secondary-400">Tax</span>
                    <span className="font-medium">{formatPrice(tax)}</span>
                  </div>
                </div>

                <hr className="my-4 border-secondary-200 dark:border-secondary-700" />

                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-secondary-900 dark:text-white">Total</span>
                  <span className="text-lg font-bold text-primary-600">{formatPrice(total)}</span>
                </div>

                <Button
                  onClick={() => router.push(ROUTES.CHECKOUT)}
                  className="mt-6 w-full"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Proceed to Checkout
                </Button>

                <Link href={ROUTES.PRODUCTS}>
                  <Button variant="ghost" className="mt-2 w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>

              {/* Free Delivery Badge */}
              <div className="rounded-xl bg-primary-50 p-4 dark:bg-primary-900/20">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="text-sm font-medium text-primary-800 dark:text-primary-300">
                      Free Delivery
                    </p>
                    <p className="text-xs text-primary-600 dark:text-primary-400">
                      Your order qualifies for free delivery. Estimated delivery: 2-3 business days
                    </p>
                  </div>
                </div>
              </div>

              {/* Secure Checkout Badge */}
              <div className="rounded-xl border border-primary-200 bg-white p-4 dark:border-primary-800 dark:bg-secondary-800">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="text-sm font-medium text-secondary-900 dark:text-white">
                      Secure Checkout
                    </p>
                    <p className="text-xs text-secondary-500">
                      Your payment information is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="container-custom py-6">
      <Skeleton className="mb-6 h-5 w-40" />
      <Skeleton className="mb-6 h-8 w-48" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white p-6 dark:bg-secondary-800">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex gap-4 border-b py-4 last:border-0">
                <Skeleton className="h-24 w-24 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/4" />
                  <div className="flex justify-between pt-4">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-white p-6 dark:bg-secondary-800">
            <Skeleton className="mb-4 h-6 w-32" />
            <div className="space-y-3">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-12" />
              </div>
            </div>
            <Skeleton className="mt-6 h-12 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
