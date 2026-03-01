'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Plus, Trash2, Phone, Home } from 'lucide-react';
import { Button, Input, EmptyState, ErrorState, Skeleton } from '@/components/ui';
import { useAddresses, useAddAddress, useRemoveAddress } from '@/features/account/hooks/useAddresses';

const addressSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  details: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, 'Please enter a valid Egyptian phone number'),
});

type AddressForm = z.infer<typeof addressSchema>;

export default function AddressesPage() {
  const { data, isLoading, isError, refetch } = useAddresses();
  const addAddress = useAddAddress();
  const removeAddress = useRemoveAddress();

  const [isFormOpen, setIsFormOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  const addresses = data?.data || [];

  const onSubmit = (formData: AddressForm) => {
    addAddress.mutate(formData, {
      onSuccess: () => {
        reset();
        setIsFormOpen(false);
      },
    });
  };

  const handleRemove = (addressId: string) => {
    if (confirm('Are you sure you want to remove this address?')) {
      removeAddress.mutate(addressId);
    }
  };

  if (isLoading) {
    return <AddressesSkeleton />;
  }

  if (isError) {
    return <ErrorState onRetry={refetch} />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-secondary-900 dark:text-white">My Addresses</h1>
          {!isFormOpen && (
            <Button onClick={() => setIsFormOpen(true)} leftIcon={<Plus className="h-4 w-4" />}>
              Add New Address
            </Button>
          )}
        </div>

        {/* Add Address Form */}
        {isFormOpen && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mb-6 rounded-lg border border-primary-200 bg-primary-50 p-4 dark:border-primary-800 dark:bg-primary-900/20"
          >
            <h3 className="mb-4 font-semibold text-secondary-900 dark:text-white">Add New Address</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Address Name"
                placeholder="e.g., Home, Office"
                {...register('name')}
                error={errors.name?.message}
              />
              <Input
                label="Phone Number"
                placeholder="01xxxxxxxxx"
                {...register('phone')}
                error={errors.phone?.message}
              />
              <div className="sm:col-span-2">
                <Input
                  label="Full Address"
                  placeholder="Street, Building, Floor, Apartment"
                  {...register('details')}
                  error={errors.details?.message}
                />
              </div>
              <Input
                label="City"
                placeholder="Enter your city"
                {...register('city')}
                error={errors.city?.message}
              />
            </div>
            <div className="mt-4 flex gap-2">
              <Button type="submit" isLoading={addAddress.isPending}>
                Save Address
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setIsFormOpen(false);
                  reset();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}

        {/* Addresses List */}
        {addresses.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <div
                key={address._id}
                className="relative rounded-lg border border-secondary-200 p-4 dark:border-secondary-700"
              >
                <button
                  onClick={() => handleRemove(address._id!)}
                  className="absolute right-3 top-3 text-secondary-400 hover:text-red-500"
                  aria-label="Remove address"
                >
                  <Trash2 className="h-4 w-4" />
                </button>

                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900/30">
                    <Home className="h-4 w-4" />
                  </div>
                  <span className="font-semibold text-secondary-900 dark:text-white">
                    {address.name}
                  </span>
                </div>

                <p className="mb-2 text-sm text-secondary-600 dark:text-secondary-400">
                  {address.details}
                </p>
                <p className="mb-2 text-sm text-secondary-600 dark:text-secondary-400">
                  {address.city}
                </p>
                <div className="flex items-center gap-1 text-sm text-secondary-500">
                  <Phone className="h-3 w-3" />
                  {address.phone}
                </div>
              </div>
            ))}
          </div>
        ) : (
          !isFormOpen && (
            <EmptyState
              icon={MapPin}
              title="No addresses saved"
              description="Add your delivery addresses for faster checkout."
              action={{
                label: 'Add Address',
                onClick: () => setIsFormOpen(true),
              }}
            />
          )
        )}
      </div>
    </div>
  );
}

function AddressesSkeleton() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-secondary-800">
      <div className="mb-6 flex justify-between">
        <Skeleton className="h-7 w-32" />
        <Skeleton className="h-10 w-36" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <div className="mb-3 flex items-center gap-2">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-5 w-20" />
            </div>
            <Skeleton className="mb-2 h-4 w-full" />
            <Skeleton className="mb-2 h-4 w-24" />
            <Skeleton className="h-4 w-32" />
          </div>
        ))}
      </div>
    </div>
  );
}
