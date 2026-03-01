import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Brand } from '@/types';

interface BrandCardProps {
  brand: Brand;
  className?: string;
}

export function BrandCard({ brand, className }: BrandCardProps) {
  return (
    <Link
      href={`/products?brand=${brand._id}`}
      className={cn(
        'card flex flex-col items-center justify-center p-6 transition-transform hover:-translate-y-1',
        className
      )}
    >
      <div className="relative h-16 w-full">
        <Image
          src={brand.image}
          alt={brand.name}
          fill
          className="object-contain"
          sizes="150px"
        />
      </div>
      <h3 className="mt-3 text-center text-sm font-medium text-secondary-700 dark:text-secondary-300">
        {brand.name}
      </h3>
    </Link>
  );
}
