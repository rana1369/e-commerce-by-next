'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Truck, Shield, RotateCcw, Headphones, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, CategoryGridSkeleton, ProductGridSkeleton } from '@/components/ui';
import { ProductCard, CategoryCard } from '@/components/product';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useCategories } from '@/features/products/hooks/useCategories';
import { ROUTES } from '@/lib/constants';

const heroSlides = [
  {
    id: 1,
    title: 'Premium Quality Guaranteed',
    subtitle: 'Fresh from farm to your table',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200',
  },
  {
    id: 2,
    title: 'Fresh Organic Produce',
    subtitle: 'Healthy choices for your family',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=1200',
  },
  {
    id: 3,
    title: 'Daily Fresh Arrivals',
    subtitle: 'New products every day',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200',
  },
];

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over 500 EGP',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: '100% secure transactions',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '14-day return policy',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated support team',
    color: 'bg-green-100 text-green-600',
  },
];

export default function HomePage() {
  const { data: productsData, isLoading: productsLoading } = useProducts({ limit: 8 });
  const { data: categoriesData, isLoading: categoriesLoading } = useCategories({ limit: 6 });
  
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative h-[400px] overflow-hidden lg:h-[500px]">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/90 to-green-500/50" />
            <div className="container-custom relative flex h-full items-center">
              <div className="max-w-lg text-white">
                <h1 className="text-4xl font-bold italic leading-tight lg:text-5xl">
                  {slide.title}
                </h1>
                <p className="mt-4 text-lg text-white/90">{slide.subtitle}</p>
                <div className="mt-8 flex gap-4">
                  <Link href={ROUTES.PRODUCTS}>
                  <button className="btn bg-white border-2 border-white/50 text-green-500 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform" >Shop Now</button>
                  </Link>
                  <Link href={ROUTES.CATEGORIES}>
                    <Button  className="btn bg-transparent border-2 border-white/50 text-white ml-2 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
                      Delivery Info
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-secondary-700 shadow-lg hover:bg-white"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-secondary-700 shadow-lg hover:bg-white"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slider Dots */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 w-3 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-primary-500' : 'bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-b border-secondary-200 bg-white py-6 dark:border-secondary-700 dark:bg-secondary-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4 rounded-lg p-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${feature.color}`}>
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
                <Button type="submit" className="bg-white text-primary-600 hover:bg-primary-50">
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
