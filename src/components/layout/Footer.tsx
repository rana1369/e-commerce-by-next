import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { APP_NAME, APP_DESCRIPTION, ROUTES } from '@/lib/constants';

const footerLinks = {
  categories: [
    { name: 'Fruits & Vegetables', href: '#' },
    { name: 'Dairy & Eggs', href: '#' },
    { name: 'Bakery & Snacks', href: '#' },
    { name: 'Meat & Seafood', href: '#' },
    { name: 'Beverages', href: '#' },
  ],
  quickLinks: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Shipping Policy', href: '/shipping' },
  ],
  customerService: [
    { name: 'My Account', href: ROUTES.ACCOUNT },
    { name: 'Order History', href: ROUTES.ORDERS },
    { name: 'Wishlist', href: ROUTES.WISHLIST },
    { name: 'Returns & Refunds', href: '/returns' },
    { name: 'Help Center', href: '/help' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t border-secondary-200 bg-white dark:border-secondary-700 dark:bg-secondary-900">
      <div className="container-custom py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href={ROUTES.HOME} className="inline-block">
              <span className="text-xl font-bold">
                <span className="text-primary-600">Fresh</span>
                <span className="text-secondary-900 dark:text-white">Cart</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-secondary-600 dark:text-secondary-400">
              {APP_DESCRIPTION}
            </p>
            <div className="mt-6 flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-secondary-400 transition-colors hover:text-primary-600"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white">Categories</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-secondary-900 dark:text-white">Customer Service</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.customerService.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-secondary-600 transition-colors hover:text-primary-600 dark:text-secondary-400"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-200 dark:border-secondary-700">
        <div className="container-custom flex flex-col items-center justify-between gap-4 py-4 sm:flex-row">
          <p className="text-sm text-secondary-600 dark:text-secondary-400">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-secondary-500">Secure payments powered by</span>
            <div className="flex gap-2">
              <div className="h-6 w-10 rounded bg-secondary-200 dark:bg-secondary-700" />
              <div className="h-6 w-10 rounded bg-secondary-200 dark:bg-secondary-700" />
              <div className="h-6 w-10 rounded bg-secondary-200 dark:bg-secondary-700" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
