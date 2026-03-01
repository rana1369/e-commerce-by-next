import Link from 'next/link';
import { ShoppingCart, Home, Search } from 'lucide-react';
import { Button } from '@/components/ui';
import { ROUTES } from '@/lib/constants';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom flex flex-col items-center justify-center py-16 text-center">
        <div className="relative mb-8">
          <span className="text-[120px] font-bold leading-none text-primary-100 dark:text-primary-900/30 sm:text-[180px]">
            4
            <ShoppingCart className="inline-block h-20 w-20 text-primary-500 sm:h-32 sm:w-32" />
            4
          </span>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-secondary-900 dark:text-white">
          Oops! Page Not Found
        </h1>

        <p className="mb-2 text-secondary-600 dark:text-secondary-400">
          The page you're looking for seems to have gone shopping!
        </p>
        <p className="mb-8 text-secondary-500 dark:text-secondary-500">
          Don't worry, our fresh products are still available for you.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href={ROUTES.HOME}>
            <Button size="lg" leftIcon={<Home className="h-5 w-5" />}>
              Back to Home
            </Button>
          </Link>
          <Link href={ROUTES.PRODUCTS}>
            <Button variant="secondary" size="lg" leftIcon={<Search className="h-5 w-5" />}>
              Search Products
            </Button>
          </Link>
        </div>

        <div className="mt-12">
          <p className="mb-4 text-sm text-secondary-500">Or explore our popular categories</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Fruits & Vegetables', 'Dairy & Eggs', 'Bakery & Snacks', 'Meat & Seafood'].map(
              (category) => (
                <Link
                  key={category}
                  href={ROUTES.PRODUCTS}
                  className="flex items-center gap-2 rounded-full border border-secondary-200 bg-white px-4 py-2 text-sm text-secondary-600 transition-colors hover:border-primary-300 hover:bg-primary-50 dark:border-secondary-700 dark:bg-secondary-800 dark:text-secondary-400 dark:hover:border-primary-700 dark:hover:bg-primary-900/20"
                >
                  {category}
                </Link>
              )
            )}
          </div>
        </div>

        <div className="mt-12 rounded-xl bg-primary-50 p-6 dark:bg-primary-900/20">
          <h2 className="mb-2 font-semibold text-secondary-900 dark:text-white">Need Help?</h2>
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            Our customer support team is here to assist you 24/7
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
            <span className="text-primary-600">+1 (800) 123-4567</span>
            <span className="text-primary-600">support@freshcart.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
