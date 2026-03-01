'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, X, Grid, List, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, Breadcrumb, Select, Skeleton } from '@/components/ui';
import { ProductGrid } from '@/components/product';
import { useProducts } from '@/features/products/hooks/useProducts';
import { useCategories } from '@/features/products/hooks/useCategories';
import { useBrands } from '@/features/products/hooks/useBrands';
import { SORT_OPTIONS, PAGINATION } from '@/lib/constants';

function ProductsPageLoading() {
  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Skeleton className="mb-6 h-6 w-48" />
        <Skeleton className="mb-6 h-8 w-64" />
        <div className="flex gap-6">
          <aside className="hidden w-64 shrink-0 lg:block">
            <Skeleton className="h-48 w-full rounded-lg" />
          </aside>
          <div className="flex-1">
            <Skeleton className="mb-6 h-16 w-full rounded-lg" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductsPageLoading />}>
      <ProductsPageContent />
    </Suspense>
  );
}

function ProductsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || PAGINATION.DEFAULT_LIMIT;
  const sort = searchParams.get('sort') || '';
  const keyword = searchParams.get('keyword') || '';
  const categoryId = searchParams.get('category') || '';
  const brandId = searchParams.get('brand') || '';

  const { data: productsData, isLoading, isError, refetch } = useProducts({
    page,
    limit,
    sort: sort || undefined,
    keyword: keyword || undefined,
    'category[in]': categoryId || undefined,
    'brand[in]': brandId || undefined,
  });

  const { data: categoriesData } = useCategories({ limit: 50 });
  const { data: brandsData } = useBrands({ limit: 50 });

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    if (key !== 'page') {
      params.delete('page');
    }
    router.push(`/products?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push('/products');
  };

  const hasActiveFilters = categoryId || brandId || keyword;

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-6">
        <Breadcrumb items={[{ label: 'Products' }]} className="mb-6" />

        <div className="mb-6">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            {keyword ? `Search Results for "${keyword}"` : 'All Products'}
          </h1>
          {productsData && (
            <p className="mt-1 text-secondary-600 dark:text-secondary-400">
              {productsData.results} products found
            </p>
          )}
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-24 space-y-6">
              <FilterSection
                title="Categories"
                options={categoriesData?.data.map((c) => ({ value: c._id, label: c.name })) || []}
                value={categoryId}
                onChange={(value) => updateParams('category', value)}
              />
              
              <FilterSection
                title="Brands"
                options={brandsData?.data.map((b) => ({ value: b._id, label: b.name })) || []}
                value={brandId}
                onChange={(value) => updateParams('brand', value)}
              />

              {hasActiveFilters && (
                <Button variant="ghost" onClick={clearFilters} className="w-full">
                  Clear All Filters
                </Button>
              )}
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-white p-4 shadow-sm dark:bg-secondary-800">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsFilterOpen(true)}
                  className="flex items-center gap-2 rounded-lg border border-secondary-200 px-3 py-2 text-sm font-medium text-secondary-700 lg:hidden dark:border-secondary-600 dark:text-secondary-300"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {hasActiveFilters && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs text-white">
                      !
                    </span>
                  )}
                </button>

                <div className="hidden items-center gap-2 sm:flex">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn(
                      'rounded-lg p-2',
                      viewMode === 'grid'
                        ? 'bg-primary-100 text-primary-600'
                        : 'text-secondary-400 hover:bg-secondary-100'
                    )}
                    aria-label="Grid view"
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn(
                      'rounded-lg p-2',
                      viewMode === 'list'
                        ? 'bg-primary-100 text-primary-600'
                        : 'text-secondary-400 hover:bg-secondary-100'
                    )}
                    aria-label="List view"
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Select
                  options={SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
                  value={sort}
                  onChange={(e) => updateParams('sort', e.target.value)}
                  className="w-44"
                  placeholder="Sort by"
                />
              </div>
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-secondary-600 dark:text-secondary-400">Active filters:</span>
                {categoryId && (
                  <FilterTag
                    label={categoriesData?.data.find((c) => c._id === categoryId)?.name || 'Category'}
                    onRemove={() => updateParams('category', '')}
                  />
                )}
                {brandId && (
                  <FilterTag
                    label={brandsData?.data.find((b) => b._id === brandId)?.name || 'Brand'}
                    onRemove={() => updateParams('brand', '')}
                  />
                )}
                {keyword && (
                  <FilterTag label={`"${keyword}"`} onRemove={() => updateParams('keyword', '')} />
                )}
              </div>
            )}

            {/* Products Grid */}
            <ProductGrid
              products={productsData?.data}
              isLoading={isLoading}
              isError={isError}
              onRetry={refetch}
              columns={viewMode === 'grid' ? 3 : 2}
            />

            {/* Pagination */}
            {productsData?.metadata && productsData.metadata.numberOfPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination
                  currentPage={page}
                  totalPages={productsData.metadata.numberOfPages}
                  onPageChange={(p) => updateParams('page', String(p))}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)} />
          <div className="absolute bottom-0 left-0 right-0 top-0 max-w-sm overflow-y-auto bg-white p-6 dark:bg-secondary-800">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setIsFilterOpen(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <FilterSection
                title="Categories"
                options={categoriesData?.data.map((c) => ({ value: c._id, label: c.name })) || []}
                value={categoryId}
                onChange={(value) => {
                  updateParams('category', value);
                  setIsFilterOpen(false);
                }}
              />
              
              <FilterSection
                title="Brands"
                options={brandsData?.data.map((b) => ({ value: b._id, label: b.name })) || []}
                value={brandId}
                onChange={(value) => {
                  updateParams('brand', value);
                  setIsFilterOpen(false);
                }}
              />
            </div>

            <div className="mt-8 flex gap-3">
              <Button variant="secondary" onClick={clearFilters} className="flex-1">
                Clear All
              </Button>
              <Button onClick={() => setIsFilterOpen(false)} className="flex-1">
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface FilterSectionProps {
  title: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

function FilterSection({ title, options, value, onChange }: FilterSectionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="rounded-lg bg-white p-4 shadow-sm dark:bg-secondary-800">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left font-medium text-secondary-900 dark:text-white"
      >
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
      </button>
      {isOpen && (
        <div className="mt-3 max-h-48 space-y-2 overflow-y-auto">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={title}
              checked={!value}
              onChange={() => onChange('')}
              className="h-4 w-4 text-primary-600"
            />
            <span className="text-sm text-secondary-600 dark:text-secondary-400">All</span>
          </label>
          {options.map((option) => (
            <label key={option.value} className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name={title}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="h-4 w-4 text-primary-600"
              />
              <span className="text-sm text-secondary-600 dark:text-secondary-400">{option.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

function FilterTag({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-sm text-primary-700 dark:bg-primary-900/30 dark:text-primary-400">
      {label}
      <button onClick={onRemove} className="hover:text-primary-900">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = [];
  const showPages = 5;
  let startPage = Math.max(1, currentPage - Math.floor(showPages / 2));
  const endPage = Math.min(totalPages, startPage + showPages - 1);

  if (endPage - startPage + 1 < showPages) {
    startPage = Math.max(1, endPage - showPages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </Button>

      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm hover:bg-secondary-100"
          >
            1
          </button>
          {startPage > 2 && <span className="px-1">...</span>}
        </>
      )}

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-lg text-sm',
            page === currentPage
              ? 'bg-primary-600 text-white'
              : 'hover:bg-secondary-100 dark:hover:bg-secondary-700'
          )}
        >
          {page}
        </button>
      ))}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="px-1">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm hover:bg-secondary-100"
          >
            {totalPages}
          </button>
        </>
      )}

      <Button
        variant="secondary"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </Button>
    </div>
  );
}
