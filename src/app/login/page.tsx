'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, ShoppingCart, Truck, Shield, Clock } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useSignIn } from '@/features/auth/hooks/useAuth';
import { SignInRequestSchema, type SignInRequest } from '@/types';
import { ROUTES } from '@/lib/constants';

export default function LoginPage() {
  const signIn = useSignIn();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInRequest>({
    resolver: zodResolver(SignInRequestSchema),
  });

  const onSubmit = (data: SignInRequest) => {
    signIn.mutate(data);
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-8 lg:py-12">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-secondary-800">
          <div className="grid lg:grid-cols-2">
            {/* Left Side - Illustration */}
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

                <div className="relative mx-auto h-64 w-64">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                    <ShoppingCart className="h-24 w-24 text-primary-600" />
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                    Fresh Groceries Delivered
                  </h2>
                  <p className="mt-2 text-secondary-600 dark:text-secondary-400">
                    Join thousands of happy customers who trust FreshCart for their daily grocery needs.
                  </p>

                  <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="flex flex-col items-center">
                      <Truck className="h-6 w-6 text-primary-600" />
                      <span className="mt-1 text-xs text-secondary-600 dark:text-secondary-400">Free Delivery</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Shield className="h-6 w-6 text-primary-600" />
                      <span className="mt-1 text-xs text-secondary-600 dark:text-secondary-400">Secure</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <Clock className="h-6 w-6 text-primary-600" />
                      <span className="mt-1 text-xs text-secondary-600 dark:text-secondary-400">24/7 Support</span>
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
                <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Welcome Back!</h1>
                <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                  Sign in to continue your fresh shopping experience
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  leftIcon={<Mail className="h-5 w-5" />}
                  {...register('email')}
                  error={errors.email?.message}
                />

                <div>
                  <Input
                    label="Password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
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
                  <div className="mt-2 flex justify-end">
                    <Link
                      href={ROUTES.FORGOT_PASSWORD}
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={signIn.isPending}
                >
                  Sign In
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-secondary-600 dark:text-secondary-400">
                  New to FreshCart?{' '}
                  <Link
                    href={ROUTES.REGISTER}
                    className="font-medium text-primary-600 hover:text-primary-700"
                  >
                    Create an account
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
