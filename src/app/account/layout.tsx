'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';
import {
  User,
  Package,
  Heart,
  MapPin,
  LogOut,
  LayoutDashboard,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Breadcrumb, FullPageSpinner } from '@/components/ui';
import { useLogout, useCurrentUser } from '@/features/auth/hooks/useAuth';
import { ROUTES } from '@/lib/constants';

const menuItems = [
  { name: 'Dashboard', href: ROUTES.ACCOUNT, icon: LayoutDashboard },
  { name: 'Orders', href: ROUTES.ORDERS, icon: Package },
  { name: 'Wishlist', href: ROUTES.WISHLIST, icon: Heart },
  { name: 'Addresses', href: ROUTES.ADDRESSES, icon: MapPin },
  { name: 'Account Details', href: ROUTES.PROFILE, icon: User },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useLogout();
  const user = useCurrentUser();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = getCookie('token');
    if (!token) {
      router.push(ROUTES.LOGIN);
    } else {
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return <FullPageSpinner />;
  }

  const currentPage = menuItems.find((item) => item.href === pathname)?.name || 'Account';

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb
          items={[
            { label: 'My Account', href: ROUTES.ACCOUNT },
            ...(pathname !== ROUTES.ACCOUNT ? [{ label: currentPage }] : []),
          ]}
          className="mb-6"
        />

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-secondary-800">
              <div className="mb-4 flex items-center gap-3 border-b border-secondary-200 pb-4 dark:border-secondary-700">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-secondary-900 dark:text-white">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-sm text-secondary-500">{user?.email}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                      pathname === item.href
                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30'
                        : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-700 dark:hover:text-white'
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                ))}
                <button
                  onClick={logout}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">{children}</main>
        </div>
      </div>
    </div>
  );
}
