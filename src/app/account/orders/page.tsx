'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Package, Eye, RotateCcw, MapPin, Search } from 'lucide-react';
import { formatPrice, formatDate } from '@/lib/utils';
import { Button, EmptyState, ErrorState, Skeleton, Badge, Select } from '@/components/ui';
import { useOrders } from '@/features/orders/hooks/useOrders';
import { ROUTES } from '@/lib/constants';

export default function OrdersPage() {
  const { data: orders, isLoading, isError, refetch } = useOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  if (isLoading) {
    return <OrdersSkeleton />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  if (!orders || orders.length === 0) {
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        description="When you place your first order, it will appear here."
        action={{
          label: 'Start Shopping',
          href: ROUTES.PRODUCTS,
        }}
      />
    );
  }

  const filteredOrders = orders?.filter((order) => {
    const matchesSearch = order._id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'delivered' && order.isDelivered) ||
      (statusFilter === 'processing' && order.isPaid && !order.isDelivered) ||
      (statusFilter === 'pending' && !order.isPaid);
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-xl font-bold text-secondary-900 dark:text-white">My Orders</h1>
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Orders' },
                { value: 'pending', label: 'Pending' },
                { value: 'processing', label: 'Processing' },
                { value: 'delivered', label: 'Delivered' },
              ]}
              className="w-36"
            />
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-lg border border-secondary-200 bg-white py-2 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-700"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {filteredOrders?.map((order) => (
            <div
              key={order._id}
              className="rounded-lg border border-secondary-200 p-4 dark:border-secondary-700"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-secondary-900 dark:text-white">
                    Order #{order.id || order._id.slice(-6).toUpperCase()}
                  </p>
                  <p className="text-sm text-secondary-500">
                    Placed on {formatDate(order.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      order.isDelivered
                        ? 'success'
                        : order.isPaid
                        ? 'primary'
                        : 'warning'
                    }
                  >
                    {order.isDelivered ? 'Delivered' : order.isPaid ? 'Processing' : 'Pending'}
                  </Badge>
                </div>
              </div>

              <div className="mb-4 flex -space-x-2 overflow-hidden">
                {order.cartItems.slice(0, 4).map((item, index) => (
                  <div
                    key={item._id}
                    className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-secondary-100 dark:border-secondary-800"
                  >
                    <Image
                      src={item.product.imageCover}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                    {item.count > 1 && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary-600 text-[10px] font-medium text-white">
                        {item.count}
                      </span>
                    )}
                  </div>
                ))}
                {order.cartItems.length > 4 && (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-secondary-200 text-sm font-medium text-secondary-600 dark:border-secondary-800 dark:bg-secondary-700 dark:text-secondary-300">
                    +{order.cartItems.length - 4}
                  </div>
                )}
              </div>

              <div className="mb-4 grid gap-4 text-sm sm:grid-cols-3">
                <div>
                  <p className="text-secondary-500">Items</p>
                  <p className="font-medium text-secondary-900 dark:text-white">
                    {order.cartItems.reduce((acc, item) => acc + item.count, 0)} items
                  </p>
                </div>
                <div>
                  <p className="text-secondary-500">Total Amount</p>
                  <p className="font-semibold text-primary-600">
                    {formatPrice(order.totalOrderPrice)}
                  </p>
                </div>
                {order.shippingAddress && (
                  <div>
                    <p className="text-secondary-500">Delivering to</p>
                    <p className="font-medium text-secondary-900 dark:text-white">
                      {order.shippingAddress.city}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700">
                  <RotateCcw className="h-4 w-4" />
                  Reorder
                </button>
                <button className="flex items-center gap-1 text-sm text-secondary-600 hover:text-secondary-700 dark:text-secondary-400">
                  <Eye className="h-4 w-4" />
                  View Details
                </button>
                {!order.isDelivered && order.isPaid && (
                  <Button size="sm" leftIcon={<MapPin className="h-4 w-4" />}>
                    Track Order
                  </Button>
                )}
                {order.isDelivered && (
                  <Button variant="secondary" size="sm">
                    Write Review
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OrdersSkeleton() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
      <Skeleton className="mb-6 h-7 w-32" />
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <div className="mb-4 flex justify-between">
              <div className="space-y-1">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <div className="mb-4 flex gap-2">
              {Array.from({ length: 4 }).map((_, j) => (
                <Skeleton key={j} className="h-12 w-12 rounded-full" />
              ))}
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-8 w-28" />
              <Skeleton className="h-8 w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
