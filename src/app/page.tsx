'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Truck, Shield, Clock, Leaf } from 'lucide-react';
import { Button, CategoryGridSkeleton, ProductGridSkeleton } from '@/components/ui';
import { ProductCard, CategoryCard } from '@/components/product';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useCategories } from '@/features/products/hooks/useCategories';
import { ROUTES } from '@/lib/constants';

const features = [
  {
    icon: Truck,
    title: 'Free Delivery',
    description: 'Free shipping on orders over $50',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: '100% secure payment methods',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Dedicated support team',
  },
  {
    icon: Leaf,
    title: 'Fresh & Organic',
    description: 'Farm fresh products daily',
  },
];

export default function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts({ limit: 8 });
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 6 });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-primary-100 dark:from-secondary-800 dark:to-secondary-900">
        <div className="container-custom py-12 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="max-w-lg">
              <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-sm font-medium text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
                Fresh & Organic
              </span>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-secondary-900 sm:text-5xl lg:text-6xl dark:text-white">
                Fresh Groceries <br />
                <span className="text-primary-600">Delivered</span> to You
              </h1>
              <p className="mt-4 text-lg text-secondary-600 dark:text-secondary-400">
                Get fresh fruits, vegetables, and groceries delivered to your doorstep. 
                Shop from the comfort of your home with FreshCart.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={ROUTES.PRODUCTS}>
                  <Button size="lg" rightIcon={<ArrowRight className="h-5 w-5" />}>
                    Shop Now
                  </Button>
                </Link>
                <Link href={ROUTES.CATEGORIES}>
                  <Button variant="secondary" size="lg">
                    Browse Categories
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative h-[500px] w-full">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800"
                  alt="Fresh groceries"
                  fill
                  className="rounded-2xl object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-secondary-200 dark:border-secondary-700">
        <div className="container-custom py-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-secondary-900 dark:text-white">{feature.title}</h3>
                  <p className="text-sm text-secondary-600 dark:text-secondary-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 lg:py-16">
        <div className="container-custom">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                Shop by Category
              </h2>
              <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                Browse our wide selection of categories
              </p>
            </div>
            <Link href={ROUTES.CATEGORIES} className="hidden sm:block">
              <Button variant="ghost" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View All
              </Button>
            </Link>
          </div>

          {categoriesLoading ? (
            <CategoryGridSkeleton count={6} />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {categoriesData?.data.slice(0, 6).map((category) => (
                <CategoryCard key={category._id} category={category} />
              ))}
            </div>
          )}

          <div className="mt-6 text-center sm:hidden">
            <Link href={ROUTES.CATEGORIES}>
              <Button variant="ghost" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View All Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-secondary-50 py-12 lg:py-16 dark:bg-secondary-800/50">
        <div className="container-custom">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                Featured Products
              </h2>
              <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                Our handpicked selection of fresh products
              </p>
            </div>
            <Link href={ROUTES.PRODUCTS} className="hidden sm:block">
              <Button variant="ghost" rightIcon={<ArrowRight className="h-4 w-4" />}>
                View All
              </Button>
            </Link>
          </div>

          {productsLoading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {productsData?.data.slice(0, 8).map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link href={ROUTES.PRODUCTS}>
              <Button rightIcon={<ArrowRight className="h-4 w-4" />}>
                Browse All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-16">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-2xl bg-primary-600 p-8 text-white lg:p-12">
            <div className="relative z-10 max-w-lg">
              <h2 className="text-3xl font-bold lg:text-4xl">
                Get 20% Off Your First Order
              </h2>
              <p className="mt-4 text-primary-100">
                Sign up for our newsletter and receive exclusive deals, recipes, and updates 
                about our fresh products.
              </p>
              <form className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 rounded-lg border-0 bg-white/20 px-4 py-3 text-white placeholder-white/70 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <Button
                  type="submit"
                  className="bg-white text-primary-600 hover:bg-primary-50"
                >
                  Subscribe
                </Button>
              </form>
            </div>
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-500 opacity-50" />
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-primary-500 opacity-50" />
          </div>
        </div>
      </section>
    </div>
  );
}
