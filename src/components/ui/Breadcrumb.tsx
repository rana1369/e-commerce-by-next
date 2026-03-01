import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center text-sm', className)}>
      <ol className="flex items-center gap-1">
        <li>
          <Link
            href="/"
            className="flex items-center text-secondary-500 transition-colors hover:text-primary-600 dark:text-secondary-400"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4 text-secondary-400" />
            {item.href ? (
              <Link
                href={item.href}
                className="text-secondary-500 transition-colors hover:text-primary-600 dark:text-secondary-400"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-secondary-900 dark:text-white">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
