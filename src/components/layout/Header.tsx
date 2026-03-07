'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  LogOut,
  Package,
  ChevronDown,
  Phone,
  Mail,
  Headphones,
  Truck,
  Gift,
} from 'lucide-react';
import { getCookie } from 'cookies-next';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/lib/constants';
import { useUIStore } from '@/store/uiStore';
import { useCartItemsCount } from '@/features/cart/hooks/useCart';
import { useWishlistCount } from '@/features/cart/hooks/useWishlist';
import { useLogout, useCurrentUser } from '@/features/auth/hooks/useAuth';
import { Button } from '@/components/ui';

const navigation = [
  { name: 'Home', href: ROUTES.HOME },
  { name: 'Shop', href: ROUTES.PRODUCTS },
  { name: 'Categories', href: ROUTES.CATEGORIES, hasDropdown: true },
  { name: 'Brands', href: ROUTES.BRANDS },
];

export function Header() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const { isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useUIStore();
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const user = useCurrentUser();
  const cartItemsCount = useCartItemsCount();
  const wishlistCount = useWishlistCount();
  const logout = useLogout();

  useEffect(() => {
    const token = getCookie('token');
    setIsAuthenticated(!!token);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`${ROUTES.PRODUCTS}?keyword=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full bg-white transition-shadow dark:bg-secondary-900',
        isScrolled && 'shadow-md'
      )}
    >
      {/* Top Bar */}
      <div className="border-b border-secondary-200 bg-white dark:border-secondary-700 dark:bg-secondary-900">
        <div className="container-custom flex h-10 items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-gray-500">
              <Truck className="h-4 w-4 text-primary-600" />
              <span>Free Shipping on Orders 500 EGP</span>
            </div>
            <div className="hidden items-center gap-2 text-gray-500 md:flex">
              <Gift className="h-4 w-4 text-primary-600" />
              <span>New Arrivals Daily</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-2 text-gray-500 sm:flex">
              <Phone className="h-4 w-4 text-primary-600" />
              <span>+1 (800) 123-4567</span>
            </div>
            <div className="hidden items-center gap-2 text-gray-500 md:flex">
              <Mail className="h-4 w-4 text-primary-600" />
              <span>support@freshcart.com</span>
            </div>
            {!isAuthenticated && (
              <div className="flex items-center gap-4 text-gray-500">
                <Link href={ROUTES.LOGIN} className="flex items-center gap-1 hover:text-primary-600">
                  <User className="h-4 w-4" />
                  Sign In
                </Link>
                <Link href={ROUTES.REGISTER} className="flex items-center gap-1 hover:text-primary-600">
                  <User className="h-4 w-4" />
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b border-secondary-200 dark:border-secondary-700">
        <div className="container-custom">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
            {/* Logo */}
            <Link href={ROUTES.HOME} className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-primary-600">
                <ShoppingCart className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold lg:text-2xl">
                <span className="text-primary-600">Fresh</span>
                <span className="text-secondary-900 dark:text-white">Cart</span>
              </span>
            </Link>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden flex-1 lg:block lg:max-w-xl">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Search for products, brands and more..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-full border border-secondary-300 py-2.5 pl-5 pr-14 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-800"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-primary-600 p-2.5 text-white hover:bg-primary-700"
                >
                  <Search className="h-4 w-4" />
                </button>
              </div>
            </form>

            {/* Desktop Navigation */}
            <nav className="hidden items-center lg:flex">
              {/* Nav Links */}
              <ul className="flex items-center gap-1">
                {navigation.map((item) => (
                  <li key={item.name} className="relative">
                    {item.hasDropdown ? (
                      <button
                        onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                        className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-secondary-700 hover:text-primary-600 dark:text-secondary-300"
                      >
                        {item.name}
                        <ChevronDown className={cn('h-4 w-4 transition-transform', isCategoriesOpen && 'rotate-180')} />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="px-4 py-2 text-sm font-medium text-secondary-700 hover:text-primary-600 dark:text-secondary-300"
                      >
                        {item.name}
                      </Link>
                    )}
                    
                    {item.hasDropdown && isCategoriesOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsCategoriesOpen(false)} />
                        <div className="absolute left-0 top-full z-20 mt-2 w-56 rounded-lg border border-secondary-200 bg-white py-2 shadow-lg dark:border-secondary-700 dark:bg-secondary-800">
                          <Link href={ROUTES.CATEGORIES} className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsCategoriesOpen(false)}>
                            Fruits & Vegetables
                          </Link>
                          <Link href={ROUTES.CATEGORIES} className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsCategoriesOpen(false)}>
                            Dairy & Eggs
                          </Link>
                          <Link href={ROUTES.CATEGORIES} className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsCategoriesOpen(false)}>
                            Bakery & Snacks
                          </Link>
                          <Link href={ROUTES.CATEGORIES} className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsCategoriesOpen(false)}>
                            Meat & Seafood
                          </Link>
                          <hr className="my-2 border-secondary-200 dark:border-secondary-700" />
                          <Link href={ROUTES.CATEGORIES} className="block px-4 py-2 text-sm font-medium text-primary-600 hover:bg-secondary-50 dark:hover:bg-secondary-700" onClick={() => setIsCategoriesOpen(false)}>
                            View All Categories
                          </Link>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>

              {/* Support */}
              <div className="mx-4 flex items-center gap-2 border-l border-secondary-200 pl-4 dark:border-secondary-700">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                  <Headphones className="h-5 w-5" />
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-secondary-900 dark:text-white">Support</p>
                  <p className="text-xs text-secondary-500">24/7 Help</p>
                </div>
              </div>

              {/* Icons */}
              <div className="flex items-center gap-4">
                <Link
                  href={ROUTES.WISHLIST}
                  className="relative text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
                >
                  <Heart className="h-6 w-6" />
                  {wishlistCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-medium text-white">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                <Link
                  href={ROUTES.CART}
                  className="relative text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {cartItemsCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-medium text-white">
                      {cartItemsCount}
                    </span>
                  )}
                </Link>

                {isAuthenticated ? (
                  <div className="relative">
                    <button
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex items-center gap-1 text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
                    >
                      <User className="h-6 w-6" />
                      <ChevronDown className="h-4 w-4" />
                    </button>

                    {isDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                        <div className="absolute right-0 top-full z-20 mt-2 w-48 rounded-lg border border-secondary-200 bg-white py-1 shadow-lg dark:border-secondary-700 dark:bg-secondary-800">
                          <div className="border-b border-secondary-200 px-4 py-2 dark:border-secondary-700">
                            <p className="font-medium text-secondary-900 dark:text-white">{user?.name || 'User'}</p>
                            <p className="text-xs text-secondary-500">{user?.email}</p>
                          </div>
                          <Link href={ROUTES.ACCOUNT} className="flex items-center gap-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsDropdownOpen(false)}>
                            <User className="h-4 w-4" />
                            My Account
                          </Link>
                          <Link href={ROUTES.ORDERS} className="flex items-center gap-2 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-700" onClick={() => setIsDropdownOpen(false)}>
                            <Package className="h-4 w-4" />
                            My Orders
                          </Link>
                          <hr className="my-1 border-secondary-200 dark:border-secondary-700" />
                          <button onClick={() => { setIsDropdownOpen(false); logout(); }} className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-secondary-50 dark:hover:bg-secondary-700">
                            <LogOut className="h-4 w-4" />
                            Logout
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <Link href={ROUTES.LOGIN}>
                    <Button size="sm" className="rounded-full">
                      <User className="mr-1 h-4 w-4" />
                      Sign In
                    </Button>
                  </Link>
                )}
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 lg:hidden">
              <Link href={ROUTES.CART} className="relative text-secondary-600">
                <ShoppingCart className="h-6 w-6" />
                {cartItemsCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-medium text-white">
                    {cartItemsCount}
                  </span>
                )}
              </Link>
              <button onClick={toggleMobileMenu} className="text-secondary-600" aria-label="Toggle menu">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Search Bar - Mobile */}
          <form onSubmit={handleSearch} className="pb-3 lg:hidden">
            <div className="relative">
              <input
                type="search"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-secondary-300 py-2 pl-4 pr-12 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-800"
              />
              <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full bg-primary-600 p-2 text-white">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full border-t border-secondary-200 bg-white shadow-lg lg:hidden dark:border-secondary-700 dark:bg-secondary-900">
          <nav className="container-custom py-4">
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="block rounded-lg px-4 py-2 text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800" onClick={closeMobileMenu}>
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="border-t border-secondary-200 pt-2 dark:border-secondary-700">
                <Link href={ROUTES.WISHLIST} className="flex items-center gap-2 rounded-lg px-4 py-2 text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800" onClick={closeMobileMenu}>
                  <Heart className="h-5 w-5" />
                  Wishlist
                  {wishlistCount > 0 && (
                    <span className="ml-auto rounded-full bg-primary-100 px-2 py-0.5 text-xs font-medium text-primary-600">
                      {wishlistCount}
                    </span>
                  )}
                </Link>
              </li>
              {isAuthenticated ? (
                <>
                  <li>
                    <Link href={ROUTES.ACCOUNT} className="flex items-center gap-2 rounded-lg px-4 py-2 text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800" onClick={closeMobileMenu}>
                      <User className="h-5 w-5" />
                      My Account
                    </Link>
                  </li>
                  <li>
                    <Link href={ROUTES.ORDERS} className="flex items-center gap-2 rounded-lg px-4 py-2 text-secondary-700 hover:bg-secondary-50 dark:text-secondary-300 dark:hover:bg-secondary-800" onClick={closeMobileMenu}>
                      <Package className="h-5 w-5" />
                      My Orders
                    </Link>
                  </li>
                  <li>
                    <button onClick={() => { closeMobileMenu(); logout(); }} className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-red-600 hover:bg-secondary-50 dark:hover:bg-secondary-800">
                      <LogOut className="h-5 w-5" />
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <li className="border-t border-secondary-200 pt-2 dark:border-secondary-700">
                  <Link href={ROUTES.LOGIN} className="block" onClick={closeMobileMenu}>
                    <Button className="w-full">Sign In</Button>
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
