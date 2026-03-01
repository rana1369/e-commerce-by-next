'use client';

import Link from 'next/link';
import { Package, Heart, MapPin, ShoppingCart, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Button, Skeleton } from '@/components/ui';
import { useCurrentUser } from '@/features/auth/hooks/useAuth';
import { useOrders } from '@/features/orders/hooks/useOrders';
import { useWishlistCount } from '@/features/cart/hooks/useWishlist';
import { useCartItemsCount } from '@/features/cart/hooks/useCart';
import { ROUTES } from '@/lib/constants';

const quickLinks = [
  { name: 'My Orders', href: ROUTES.ORDERS, icon: Package, color: 'bg-blue-100 text-blue-600' },
  { name: 'Wishlist', href: ROUTES.WISHLIST, icon: Heart, color: 'bg-red-100 text-red-600' },
  { name: 'Addresses', href: ROUTES.ADDRESSES, icon: MapPin, color: 'bg-green-100 text-green-600' },
  { name: 'Cart', href: ROUTES.CART, icon: ShoppingCart, color: 'bg-orange-100 text-orange-600' },
];

export default function AccountDashboard() {
  const user = useCurrentUser();
  const { data: ordersData, isLoading: ordersLoading } = useOrders();
  const wishlistCount = useWishlistCount();
  const cartItemsCount = useCartItemsCount();

  const recentOrders = ordersData?.slice(0, 3) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0] || 'User'}!</h1>
        <p className="mt-1 text-primary-100">
          From your account dashboard you can view your recent orders, manage your addresses, and edit your account details.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-secondary-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">
                {ordersLoading ? '-' : ordersData?.length || 0}
              </p>
              <p className="text-sm text-secondary-500">Total Orders</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-secondary-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-600">
              <Heart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{wishlistCount}</p>
              <p className="text-sm text-secondary-500">Wishlist Items</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-secondary-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
              <ShoppingCart className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">{cartItemsCount}</p>
              <p className="text-sm text-secondary-500">Cart Items</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-secondary-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-secondary-900 dark:text-white">-</p>
              <p className="text-sm text-secondary-500">Saved Addresses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <h2 className="mb-4 text-lg font-semibold text-secondary-900 dark:text-white">Quick Links</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 rounded-lg border border-secondary-200 p-4 transition-colors hover:border-primary-300 hover:bg-primary-50 dark:border-secondary-700 dark:hover:border-primary-700 dark:hover:bg-primary-900/20"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${link.color}`}>
                <link.icon className="h-5 w-5" />
              </div>
              <span className="font-medium text-secondary-700 dark:text-secondary-300">{link.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">Recent Orders</h2>
          <Link href={ROUTES.ORDERS}>
            <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
              View All
            </Button>
          </Link>
        </div>

        {ordersLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <Skeleton className="h-6 w-16" />
              </div>
            ))}
          </div>
        ) : recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order._id}
                className="flex items-center justify-between border-b border-secondary-200 pb-4 last:border-0 dark:border-secondary-700"
              >
                <div>
                  <p className="font-medium text-secondary-900 dark:text-white">
                    Order #{order.id || order._id.slice(-6).toUpperCase()}
                  </p>
                  <p className="text-sm text-secondary-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-primary-600">
                    {formatPrice(order.totalOrderPrice)}
                  </p>
                  <span
                    className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                      order.isDelivered
                        ? 'bg-green-100 text-green-800'
                        : order.isPaid
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {order.isDelivered ? 'Delivered' : order.isPaid ? 'Processing' : 'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-secondary-500">No orders yet</p>
        )}
      </div>
    </div>
  );
}
