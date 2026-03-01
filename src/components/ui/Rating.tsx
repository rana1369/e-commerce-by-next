import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingProps {
  value: number;
  max?: number;
  showValue?: boolean;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export function Rating({ value, max = 5, showValue = true, count, size = 'md', className }: RatingProps) {
  const roundedValue = Math.round(value * 2) / 2;
  
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex">
        {Array.from({ length: max }).map((_, index) => {
          const filled = index < Math.floor(roundedValue);
          const halfFilled = !filled && index < roundedValue;
          
          return (
            <Star
              key={index}
              className={cn(
                sizes[size],
                filled
                  ? 'fill-yellow-400 text-yellow-400'
                  : halfFilled
                  ? 'fill-yellow-400/50 text-yellow-400'
                  : 'fill-secondary-200 text-secondary-200 dark:fill-secondary-600 dark:text-secondary-600'
              )}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm text-secondary-600 dark:text-secondary-400">
          {value.toFixed(1)}
          {count !== undefined && <span className="ml-1">({count})</span>}
        </span>
      )}
    </div>
  );
}
