'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ArrowRight, Check } from 'lucide-react';
import { Breadcrumb, Skeleton, ErrorState, Button, Select } from '@/components/ui';
import { BrandCard } from '@/components/product';
import { useBrands } from '@/features/products/hooks/useBrands';
import { ROUTES } from '@/lib/constants';

const featuredBrands = [
  {
    id: '1',
    name: "Nature's Harvest",
    type: 'Premium Organic Products',
    description: 'Bringing the freshest organic fruits and vegetables from farm to table since 1985.',
    products: 124,
  },
  {
    id: '2',
    name: 'Pure Dairy',
    type: 'Farm Fresh Dairy Products',
    description: 'Ethically sourced dairy products from family-owned farms with no artificial additives.',
    products: 87,
  },
  {
    id: '3',
    name: 'Hearth & Grain',
    type: 'Artisan Bakery Products',
    description: 'Handcrafted breads and pastries made with traditional methods and organic ingredients.',
    products: 62,
  },
];

const partnerBenefits = [
  'Access to over 1 million active customers',
  'Dedicated account manager for your brand',
  'Marketing and promotional opportunities',
  'Streamlined logistics and fulfillment',
];

export default function BrandsPage() {
  const { data, isLoading, isError, refetch } = useBrands({ limit: 50 });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('alphabetical');

  const filteredBrands = data?.data.filter((brand) =>
    brand.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedBrands = filteredBrands?.sort((a, b) => {
    if (sortBy === 'alphabetical') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Brands' }]} className="mb-6" />

        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
            Our Partner Brands
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-secondary-600 dark:text-secondary-400">
            Discover quality products from our trusted brand partners. We&apos;ve partnered with leading brands to bring you the best selection of fresh and organic products.
          </p>
        </div>

        {/* Featured Brands */}
        <div className="mb-12">
          <h2 className="mb-6 text-xl font-bold text-secondary-900 dark:text-white">Featured Brands</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredBrands.map((brand) => (
              <div key={brand.id} className="relative overflow-hidden rounded-xl bg-gradient-to-br from-secondary-100 to-secondary-200 p-6 dark:from-secondary-800 dark:to-secondary-700">
                <div className="mb-4 h-20 w-full rounded-lg bg-white/50 dark:bg-secondary-600/50" />
                <h3 className="text-lg font-bold text-secondary-900 dark:text-white">{brand.name}</h3>
                <p className="text-sm text-secondary-500">{brand.type}</p>
                <p className="mt-3 text-sm text-secondary-600 dark:text-secondary-400">{brand.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-secondary-500">{brand.products} Products</span>
                  <Link href={ROUTES.PRODUCTS} className="flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700">
                    View Products <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search and Sort */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400" />
            <input
              type="text"
              placeholder="Search brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-secondary-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-800"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-secondary-500">Sort by:</span>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'alphabetical', label: 'Alphabetical: A-Z' },
                { value: 'popular', label: 'Most Popular' },
                { value: 'products', label: 'Most Products' },
              ]}
              className="w-44"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="card flex flex-col items-center p-6">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="mt-3 h-4 w-20" />
                <Skeleton className="mt-2 h-3 w-16" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <ErrorState onRetry={refetch} />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {sortedBrands?.map((brand) => (
              <BrandCard key={brand._id} brand={brand} />
            ))}
          </div>
        )}

        {/* Become a Partner CTA */}
        <div className="mt-16 overflow-hidden rounded-2xl bg-primary-600">
          <div className="grid items-center gap-8 p-8 lg:grid-cols-2 lg:p-12">
            <div className="text-white">
              <h2 className="text-2xl font-bold lg:text-3xl">Want to become a brand partner?</h2>
              <p className="mt-3 text-primary-100">
                Join our growing family of quality brands. Showcase your products to our engaged customer base and grow your business with FreshCart.
              </p>
              <ul className="mt-6 space-y-3">
                {partnerBenefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary-300" />
                    <span className="text-primary-50">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Button variant="secondary" className="mt-8" size="lg">
                Apply to Become a Partner
              </Button>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-video rounded-xl bg-primary-500/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
