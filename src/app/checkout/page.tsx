'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreditCard, Truck, ArrowLeft, CheckCircle, Lock } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Button, Breadcrumb, Input, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useCart } from '@/features/cart/hooks/useCart';
import { useCreateCashOrder, useCheckoutSession } from '@/features/checkout/hooks/useCheckout';
import { ROUTES } from '@/lib/constants';

const checkoutSchema = z.object({
  details: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, 'Please enter a valid Egyptian phone number'),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useCart();
  const createCashOrder = useCreateCashOrder();
  const checkoutSession = useCheckoutSession();

  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
  });

  const cart = data?.data;
  const cartItems = cart?.products || [];
  const cartId = cart?._id;
  const subtotal = cart?.totalCartPrice || 0;

  const onSubmit = (formData: CheckoutForm) => {
    if (!cartId) return;

    if (paymentMethod === 'cash') {
      createCashOrder.mutate({
        cartId,
        shippingAddress: formData,
      });
    } else {
      checkoutSession.mutate({
        cartId,
        shippingAddress: formData,
      });
    }
  };

  if (isLoading) {
    return <CheckoutSkeleton />;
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
        <Breadcrumb items={[{ label: 'Cart', href: ROUTES.CART }, { label: 'Checkout' }]} className="mb-6" />
        <EmptyState
          icon={CheckCircle}
          title="Your cart is empty"
          description="Add some products to your cart before checking out."
          action={{
            label: 'Browse Products',
            href: ROUTES.PRODUCTS,
          }}
        />
      </div>
    );
  }

  const isSubmitting = createCashOrder.isPending || checkoutSession.isPending;

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb
          items={[{ label: 'Cart', href: ROUTES.CART }, { label: 'Checkout' }]}
          className="mb-6"
        />

        <h1 className="mb-6 text-2xl font-bold text-secondary-900 dark:text-white">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Content */}
            <div className="space-y-6 lg:col-span-2">
              {/* Payment Method */}
              <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
                <h2 className="mb-4 text-lg font-semibold text-secondary-900 dark:text-white">
                  Payment Method
                </h2>

                <div className="grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all',
                      paymentMethod === 'cash'
                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-secondary-200 hover:border-secondary-300 dark:border-secondary-700'
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-lg',
                        paymentMethod === 'cash'
                          ? 'bg-primary-600 text-white'
                          : 'bg-secondary-100 text-secondary-600 dark:bg-secondary-700 dark:text-secondary-400'
                      )}
                    >
                      <Truck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">Cash on Delivery</p>
                      <p className="text-sm text-secondary-500">Pay when your order arrives</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={cn(
                      'flex items-center gap-3 rounded-lg border-2 p-4 text-left transition-all',
                      paymentMethod === 'card'
                        ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20'
                        : 'border-secondary-200 hover:border-secondary-300 dark:border-secondary-700'
                    )}
                  >
                    <div
                      className={cn(
                        'flex h-10 w-10 items-center justify-center rounded-lg',
                        paymentMethod === 'card'
                          ? 'bg-primary-600 text-white'
                          : 'bg-secondary-100 text-secondary-600 dark:bg-secondary-700 dark:text-secondary-400'
                      )}
                    >
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">Online Payment</p>
                      <p className="text-sm text-secondary-500">Pay securely with card</p>
                    </div>
                  </button>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
                <h2 className="mb-4 text-lg font-semibold text-secondary-900 dark:text-white">
                  Shipping Address
                </h2>

                <div className="space-y-4">
                  <Input
                    label="Delivery Address *"
                    placeholder="Enter your full address"
                    {...register('details')}
                    error={errors.details?.message}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="City *"
                      placeholder="Enter your city"
                      {...register('city')}
                      error={errors.city?.message}
                    />

                    <Input
                      label="Phone Number *"
                      placeholder="01xxxxxxxxx"
                      {...register('phone')}
                      error={errors.phone?.message}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
                  <h2 className="mb-4 text-lg font-semibold text-secondary-900 dark:text-white">
                    Order Summary
                  </h2>

                  <div className="max-h-64 space-y-3 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item._id} className="flex gap-3">
                        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-secondary-100">
                          <Image
                            src={item.product.imageCover}
                            alt={item.product.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-medium text-white">
                            {item.count}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="line-clamp-1 text-sm font-medium text-secondary-900 dark:text-white">
                            {item.product.title}
                          </p>
                          <p className="text-sm text-primary-600">{formatPrice(item.price * item.count)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <hr className="my-4 border-secondary-200 dark:border-secondary-700" />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600 dark:text-secondary-400">Subtotal</span>
                      <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600 dark:text-secondary-400">Shipping</span>
                      <span className="font-medium text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600 dark:text-secondary-400">Tax</span>
                      <span className="font-medium">{formatPrice(subtotal * 0.14)}</span>
                    </div>
                  </div>

                  <hr className="my-4 border-secondary-200 dark:border-secondary-700" />

                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-secondary-900 dark:text-white">Total</span>
                    <span className="text-lg font-bold text-primary-600">
                      {formatPrice(subtotal + subtotal * 0.14)}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    className="mt-6 w-full"
                    size="lg"
                    isLoading={isSubmitting}
                  >
                    {paymentMethod === 'cash' ? 'Place Order' : 'Proceed to Payment'}
                  </Button>

                  <button
                    type="button"
                    onClick={() => router.push(ROUTES.CART)}
                    className="mt-3 flex w-full items-center justify-center gap-2 text-sm text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Return to Cart
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2 text-sm text-secondary-500">
                  <Lock className="h-4 w-4" />
                  Secure checkout with SSL encryption
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function CheckoutSkeleton() {
  return (
    <div className="container-custom py-6">
      <Skeleton className="mb-6 h-5 w-40" />
      <Skeleton className="mb-6 h-8 w-32" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-xl bg-white p-6 dark:bg-secondary-800">
            <Skeleton className="mb-4 h-6 w-40" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </div>
          </div>
          <div className="rounded-xl bg-white p-6 dark:bg-secondary-800">
            <Skeleton className="mb-4 h-6 w-40" />
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="rounded-xl bg-white p-6 dark:bg-secondary-800">
            <Skeleton className="mb-4 h-6 w-32" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="h-16 w-16 rounded-lg" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
              ))}
            </div>
            <Skeleton className="mt-6 h-12 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
