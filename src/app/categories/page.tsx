'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Apple, Leaf, Egg, Beef, Citrus, GlassWater } from 'lucide-react';
import { Breadcrumb, CategoryGridSkeleton, ErrorState, Button, Select } from '@/components/ui';
import { CategoryCard } from '@/components/product';
import { useCategories } from '@/features/products/hooks/useCategories';
import { ROUTES } from '@/lib/constants';

const popularSubcategories = [
  { icon: Apple, name: 'Fresh Fruits', items: 42 },
  { icon: Leaf, name: 'Fresh Vegetables', items: 36 },
  { icon: Egg, name: 'Dairy & Eggs', items: 24 },
  { icon: Citrus, name: 'Citrus', items: 28 },
  { icon: Beef, name: 'Meat & Seafood', items: 18 },
  { icon: GlassWater, name: 'Beverages', items: 22 },
];

const seasonalCategories = [
  { name: 'Summer Fruits', items: 28, color: 'bg-orange-500' },
  { name: 'Fall Harvest', items: 32, color: 'bg-amber-600' },
  { name: 'Holiday Baking', items: 24, color: 'bg-red-600' },
];

export default function CategoriesPage() {
  const { data, isLoading, isError, refetch } = useCategories({ limit: 50 });
  const [sortBy, setSortBy] = useState('featured');

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Categories' }]} className="mb-6" />

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
              Shop by Categories
            </h1>
            <p className="mt-1 text-secondary-600 dark:text-secondary-400">
              Browse our wide selection of fresh products by category
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-secondary-500">Sort by:</span>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'featured', label: 'Featured' },
                { value: 'alphabetical', label: 'A-Z' },
                { value: 'popular', label: 'Most Popular' },
              ]}
              className="w-36"
            />
          </div>
        </div>

        {isLoading ? (
          <CategoryGridSkeleton count={12} />
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {data?.data.map((category) => (
              <CategoryCard key={category._id} category={category} />
            ))}
          </div>
        )}

        {/* Popular Subcategories */}
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">Popular Subcategories</h2>
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
            {popularSubcategories.map((sub) => (
              <Link
                key={sub.name}
                href={ROUTES.PRODUCTS}
                className="flex flex-col items-center rounded-xl bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-secondary-800"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                  <sub.icon className="h-7 w-7 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-secondary-900 dark:text-white">{sub.name}</span>
                <span className="text-xs text-secondary-500">{sub.items} items</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Category Spotlight */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-gradient-to-r from-primary-600 to-primary-700">
          <div className="grid items-center gap-8 p-8 lg:grid-cols-2 lg:p-12">
            <div className="text-white">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium">Featured Category</span>
              <h2 className="mt-4 text-3xl font-bold">Organic Fruits & Vegetables</h2>
              <p className="mt-3 text-primary-100">
                Discover our wide range of certified organic produce, sourced from local farms and delivered fresh to your doorstep.
              </p>
              <ul className="mt-6 space-y-2 text-primary-50">
                <li className="flex items-center gap-2">✓ 100% Certified Organic</li>
                <li className="flex items-center gap-2">✓ Locally Sourced When Available</li>
                <li className="flex items-center gap-2">✓ No Pesticides or Harmful Chemicals</li>
              </ul>
              <Link href={ROUTES.PRODUCTS}>
                <Button variant="secondary" className="mt-6" size="lg">
                  Explore Category
                </Button>
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-video rounded-xl bg-primary-500/30" />
            </div>
          </div>
        </div>

        {/* Seasonal Categories */}
        <div className="mt-16">
          <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">Seasonal Categories</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {seasonalCategories.map((cat) => (
              <Link
                key={cat.name}
                href={ROUTES.PRODUCTS}
                className={`relative overflow-hidden rounded-xl ${cat.color} p-6 text-white transition-transform hover:scale-[1.02]`}
              >
                <span className="absolute right-4 top-4 rounded-full bg-white/20 px-2 py-0.5 text-xs">Limited Time</span>
                <h3 className="text-lg font-bold">{cat.name}</h3>
                <p className="mt-1 text-sm text-white/80">{cat.items} items</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 rounded-2xl bg-secondary-100 p-8 text-center dark:bg-secondary-800">
          <h2 className="text-xl font-bold text-secondary-900 dark:text-white">Subscribe to our Newsletter</h2>
          <p className="mt-2 text-secondary-600 dark:text-secondary-400">
            Stay updated with our latest offers, recipes, and health tips.
          </p>
          <div className="mx-auto mt-6 flex max-w-md gap-2">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 rounded-lg border border-secondary-200 bg-white px-4 py-2.5 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-700"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
