'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, User, Phone, Check } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useSignUp } from '@/features/auth/hooks/useAuth';
import { SignUpRequestSchema, type SignUpRequest } from '@/types';
import { ROUTES } from '@/lib/constants';

const benefits = [
  'Fresh & Organic products sourced directly from farms',
  'Same-day delivery available in most areas',
  'Your data and payments are completely secure',
];

export default function RegisterPage() {
  const signUp = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpRequest>({
    resolver: zodResolver(SignUpRequestSchema),
  });

  const onSubmit = (data: SignUpRequest) => {
    signUp.mutate(data);
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-8 lg:py-12">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-secondary-800">
          <div className="grid lg:grid-cols-2">
            {/* Left Side - Info */}
            <div className="hidden bg-gradient-to-br from-primary-50 to-primary-100 p-12 lg:block dark:from-secondary-700 dark:to-secondary-800">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <Link href={ROUTES.HOME} className="inline-block">
                    <span className="text-2xl font-bold">
                      <span className="text-primary-600">Fresh</span>
                      <span className="text-secondary-900 dark:text-white">Cart</span>
                    </span>
                  </Link>
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-secondary-900 dark:text-white">
                    Welcome to <span className="text-primary-600">Fresh</span>Cart
                  </h2>
                  <p className="mt-4 text-secondary-600 dark:text-secondary-400">
                    Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
                  </p>

                  <ul className="mt-8 space-y-4">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                          <Check className="h-4 w-4" />
                        </div>
                        <span className="text-secondary-700 dark:text-secondary-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-white/50 p-4 dark:bg-secondary-800/50">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium text-secondary-900 dark:text-white">50K+ Users</p>
                      <p className="text-sm text-secondary-600 dark:text-secondary-400">Trust FreshCart daily</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 lg:p-12">
              <div className="mb-8 lg:hidden">
                <Link href={ROUTES.HOME} className="inline-block">
                  <span className="text-2xl font-bold">
                    <span className="text-primary-600">Fresh</span>
                    <span className="text-secondary-900 dark:text-white">Cart</span>
                  </span>
                </Link>
              </div>

              <div className="mb-8">
                <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Create Your Account</h1>
                <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                  Start your fresh journey with us today
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Full Name"
                  placeholder="Enter your full name"
                  leftIcon={<User className="h-5 w-5" />}
                  {...register('name')}
                  error={errors.name?.message}
                />

                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  leftIcon={<Mail className="h-5 w-5" />}
                  {...register('email')}
                  error={errors.email?.message}
                />

                <Input
                  label="Phone Number"
                  placeholder="01xxxxxxxxx"
                  leftIcon={<Phone className="h-5 w-5" />}
                  {...register('phone')}
                  error={errors.phone?.message}
                />

                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Create a strong password"
                  leftIcon={<Lock className="h-5 w-5" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  }
                  {...register('password')}
                  error={errors.password?.message}
                />

                <Input
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Confirm your password"
                  leftIcon={<Lock className="h-5 w-5" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="focus:outline-none"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  }
                  {...register('rePassword')}
                  error={errors.rePassword?.message}
                />

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={signUp.isPending}
                >
                  Create My Account
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  Already have an account?{' '}
                  <Link
                    href={ROUTES.LOGIN}
                    className="font-medium text-primary-600 hover:text-primary-700"
                  >
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
