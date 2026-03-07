'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, User, Phone, Check, Star, ShoppingCart, Tag, Clock } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useSignUp } from '@/features/auth/hooks/useAuth';
import { SignUpRequestSchema, type SignUpRequest } from '@/types';
import { ROUTES } from '@/lib/constants';

const benefits = [
  { icon: Check, title: 'Fresh & Organic', desc: 'Premium quality products sourced directly from farms' },
  { icon: Check, title: 'Fast Delivery', desc: 'Same-day delivery available in most areas' },
  { icon: Check, title: 'Secure Shopping', desc: 'Your data and payments are completely secure' },
];

const whyCreateAccount = [
  { icon: ShoppingCart, title: 'Faster Checkout', desc: 'Save your delivery information for a quicker shopping experience.' },
  { icon: Tag, title: 'Exclusive Deals', desc: 'Get access to member-only discounts and early sale notifications.' },
  { icon: Clock, title: 'Order History', desc: 'Easily track and reorder your favorite products from past purchases.' },
];

export default function RegisterPage() {
  const signUp = useSignUp();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [receiveEmails, setReceiveEmails] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignUpRequest>({
    resolver: zodResolver(SignUpRequestSchema),
  });

  const password = watch('password', '');
  const passwordChecks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    symbol: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const onSubmit = (data: SignUpRequest) => {
    if (!acceptTerms) return;
    signUp.mutate(data);
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-8 lg:py-12">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-secondary-800">
          <div className="grid lg:grid-cols-2">
            {/* Left Side - Info */}
            <div className="hidden bg-gradient-to-br from-primary-50 to-primary-100 p-12 lg:flex lg:flex-col lg:justify-between dark:from-secondary-700 dark:to-secondary-800">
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
                      <div>
                        <p className="font-medium text-secondary-900 dark:text-white">{benefit.title}</p>
                        <p className="text-sm text-secondary-600 dark:text-secondary-400">{benefit.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Testimonial */}
              <div className="mt-8 rounded-xl bg-white/60 p-6 dark:bg-secondary-800/60">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                    <User className="h-6 w-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-secondary-900 dark:text-white">Sarah Johnson</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm italic text-secondary-600 dark:text-secondary-400">
                  &ldquo;FreshCart has completely changed how I shop for groceries. The quality is amazing and delivery is always on time!&rdquo;
                </p>
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="p-8 lg:p-10">
              <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">Create Your Account</h1>
                <p className="mt-1 text-secondary-600 dark:text-secondary-400">
                  Start your fresh journey with us today
                </p>
              </div>

              {/* Social Login Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-secondary-200 bg-white px-4 py-2.5 text-sm font-medium text-secondary-700 transition-colors hover:bg-secondary-50 dark:border-secondary-600 dark:bg-secondary-700 dark:text-secondary-200"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>

                <button
                  type="button"
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-secondary-200 bg-white px-4 py-2.5 text-sm font-medium text-secondary-700 transition-colors hover:bg-secondary-50 dark:border-secondary-600 dark:bg-secondary-700 dark:text-secondary-200"
                >
                  <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </button>
              </div>

              <div className="my-5 flex items-center">
                <div className="flex-1 border-t border-secondary-200 dark:border-secondary-600" />
                <span className="px-4 text-xs text-secondary-500">OR</span>
                <div className="flex-1 border-t border-secondary-200 dark:border-secondary-600" />
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="First Name *"
                    placeholder="John"
                    {...register('name')}
                    error={errors.name?.message}
                  />
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-secondary-700 dark:text-secondary-300">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      placeholder="Doe"
                      className="w-full rounded-lg border border-secondary-200 px-4 py-2.5 text-secondary-900 placeholder-secondary-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-secondary-600 dark:bg-secondary-700 dark:text-white"
                    />
                  </div>
                </div>

                <Input
                  label="Email Address *"
                  type="email"
                  placeholder="john.doe@example.com"
                  leftIcon={<Mail className="h-5 w-5" />}
                  {...register('email')}
                  error={errors.email?.message}
                />

                <Input
                  label="Phone Number"
                  placeholder="+1 (555) 123-4567"
                  leftIcon={<Phone className="h-5 w-5" />}
                  {...register('phone')}
                  error={errors.phone?.message}
                />

                <div>
                  <Input
                    label="Password *"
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
                  <div className="mt-2 space-y-1 text-xs">
                    <p className="text-secondary-500">Must be at least 8 characters with numbers and symbols</p>
                    <div className="flex items-center gap-4">
                      <span className={passwordChecks.length ? 'text-primary-600' : 'text-secondary-400'}>
                        {passwordChecks.length ? '✓' : '○'} 8+ chars
                      </span>
                      <span className={passwordChecks.uppercase ? 'text-primary-600' : 'text-secondary-400'}>
                        {passwordChecks.uppercase ? '✓' : '○'} Uppercase
                      </span>
                      <span className={passwordChecks.number ? 'text-primary-600' : 'text-secondary-400'}>
                        {passwordChecks.number ? '✓' : '○'} Number
                      </span>
                    </div>
                  </div>
                </div>

                <Input
                  label="Confirm Password *"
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

                <div className="space-y-3">
                  <label className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={receiveEmails}
                      onChange={(e) => setReceiveEmails(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      I&apos;d like to receive promotional emails about new products, discounts, and exclusive offers.
                    </span>
                  </label>

                  <label className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      checked={acceptTerms}
                      onChange={(e) => setAcceptTerms(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                    />
                    <span className="text-sm text-secondary-600 dark:text-secondary-400">
                      I agree to the{' '}
                      <Link href="/terms" className="text-primary-600 hover:underline">Terms of Service</Link>
                      {' '}and{' '}
                      <Link href="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link> *
                    </span>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  isLoading={signUp.isPending}
                  disabled={!acceptTerms}
                >
                  <User className="mr-2 h-5 w-5" />
                  Create My Account
                </Button>
              </form>

              <div className="mt-5 text-center">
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

        {/* Why Create an Account Section */}
        <div className="mx-auto mt-12 max-w-5xl">
          <h3 className="mb-8 text-center text-xl font-bold text-secondary-900 dark:text-white">
            Why Create an Account with FreshCart?
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {whyCreateAccount.map((item, index) => (
              <div key={index} className="flex flex-col items-center rounded-xl bg-white p-6 text-center shadow-sm dark:bg-secondary-800">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                  <item.icon className="h-7 w-7 text-primary-600" />
                </div>
                <h4 className="mb-2 font-semibold text-secondary-900 dark:text-white">{item.title}</h4>
                <p className="text-sm text-secondary-600 dark:text-secondary-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
