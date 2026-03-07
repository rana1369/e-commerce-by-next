'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, ShoppingCart, Truck, Shield, Clock, Users, Star } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useSignIn } from '@/features/auth/hooks/useAuth';
import { SignInRequestSchema, type SignInRequest } from '@/types';
import { ROUTES } from '@/lib/constants';

export default function LoginPage() {
  const signIn = useSignIn();
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(false);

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
            <div className="hidden bg-gradient-to-br from-primary-50 to-primary-100 p-12 lg:flex lg:flex-col lg:justify-center dark:from-secondary-700 dark:to-secondary-800">
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-8 h-72 w-72">
                  <div className="flex h-full w-full items-center justify-center">
                    <ShoppingCart className="h-32 w-32 text-primary-600" />
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-secondary-900 dark:text-white">
                  Fresh Groceries Delivered
                </h2>
                <p className="mt-3 max-w-sm text-secondary-600 dark:text-secondary-400">
                  Join thousands of happy customers who trust FreshCart for their daily grocery needs
                </p>

                <div className="mt-8 flex items-center justify-center gap-8">
                  <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-primary-600" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">Free Delivery</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary-600" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary-600" />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">24/7 Support</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 lg:p-12">
              <div className="mb-6 text-center">
                <Link href={ROUTES.HOME} className="inline-block">
                  <span className="text-2xl font-bold">
                    <span className="text-primary-600">Fresh</span>
                    <span className="text-secondary-900 dark:text-white">Cart</span>
                  </span>
                </Link>
                <h1 className="mt-4 text-2xl font-bold text-secondary-900 dark:text-white">Welcome Back!</h1>
                <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                  Sign in to continue your fresh shopping experience
                </p>
              </div>

              {/* Social Login Buttons */}
              <div className="space-y-3">
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-secondary-200 bg-white px-4 py-3 font-medium text-secondary-700 transition-colors hover:bg-secondary-50 dark:border-secondary-600 dark:bg-secondary-700 dark:text-secondary-200 dark:hover:bg-secondary-600"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Continue with Google
                </button>

                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-secondary-200 bg-white px-4 py-3 font-medium text-secondary-700 transition-colors hover:bg-secondary-50 dark:border-secondary-600 dark:bg-secondary-700 dark:text-secondary-200 dark:hover:bg-secondary-600"
                >
                  <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Continue with Facebook
                </button>
              </div>

              <div className="my-6 flex items-center">
                <div className="flex-1 border-t border-secondary-200 dark:border-secondary-600" />
                <span className="px-4 text-sm text-secondary-500">OR CONTINUE WITH EMAIL</span>
                <div className="flex-1 border-t border-secondary-200 dark:border-secondary-600" />
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your email"
                  leftIcon={<Mail className="h-5 w-5" />}
                  {...register('email')}
                  error={errors.email?.message}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                      Password
                    </label>
                    <Link
                      href={ROUTES.FORGOT_PASSWORD}
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  <Input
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
                </div>

                <div className="flex items-center">
                  <input
                    id="keep-signed-in"
                    type="checkbox"
                    checked={keepSignedIn}
                    onChange={(e) => setKeepSignedIn(e.target.checked)}
                    className="h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                  />
                  <label htmlFor="keep-signed-in" className="ml-2 text-sm text-secondary-600 dark:text-secondary-400">
                    Keep me signed in
                  </label>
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

              {/* Trust Badges */}
              <div className="mt-8 flex items-center justify-center gap-6 border-t border-secondary-100 pt-6 dark:border-secondary-700">
                <div className="flex items-center gap-1.5 text-sm text-secondary-500">
                  <Lock className="h-4 w-4" />
                  <span>SSL Secured</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-secondary-500">
                  <Users className="h-4 w-4" />
                  <span>50K+ Users</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-secondary-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span>4.9 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
