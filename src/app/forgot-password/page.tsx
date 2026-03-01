'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Lock, ArrowLeft, ShieldCheck, HelpCircle, RefreshCcw } from 'lucide-react';
import { Button, Input } from '@/components/ui';
import { useForgotPassword } from '@/features/auth/hooks/useAuth';
import { ForgotPasswordRequestSchema, type ForgotPasswordRequest } from '@/types';
import { ROUTES } from '@/lib/constants';

const helpOptions = [
  {
    icon: HelpCircle,
    title: 'Contact Support',
    description: 'Our customer support team is available 24/7 to assist you.',
    action: 'Contact Us',
    href: '/contact',
  },
  {
    icon: RefreshCcw,
    title: 'Email Not Received?',
    description: 'Check your spam folder or request a new reset link.',
    action: 'Resend Email',
    href: '#',
  },
];

export default function ForgotPasswordPage() {
  const forgotPassword = useForgotPassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordRequest>({
    resolver: zodResolver(ForgotPasswordRequestSchema),
  });

  const onSubmit = (data: ForgotPasswordRequest) => {
    forgotPassword.mutate(data);
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-12">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl bg-white p-8 shadow-xl dark:bg-secondary-800">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                <Lock className="h-8 w-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
                Forgot your password?
              </h1>
              <p className="mt-2 text-secondary-600 dark:text-secondary-400">
                No worries! Enter your email address and we'll send you a link to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <Input
                label="Email Address"
                type="email"
                placeholder="Your registered email address"
                leftIcon={<Mail className="h-5 w-5" />}
                {...register('email')}
                error={errors.email?.message}
              />

              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={forgotPassword.isPending}
              >
                Send Reset Link
              </Button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href={ROUTES.LOGIN}
                className="inline-flex items-center gap-2 text-sm text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Remember your password? Sign In
              </Link>
            </div>

            <div className="mt-8 rounded-lg bg-primary-50 p-4 dark:bg-primary-900/20">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-primary-600" />
                <div>
                  <p className="text-sm font-medium text-primary-800 dark:text-primary-300">
                    Security Notice
                  </p>
                  <p className="mt-1 text-xs text-primary-700 dark:text-primary-400">
                    For your security, a password reset link will be sent to your registered email address. 
                    The link will expire after 30 minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="mb-4 text-center text-lg font-semibold text-secondary-900 dark:text-white">
              Need additional help?
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {helpOptions.map((option) => (
                <Link
                  key={option.title}
                  href={option.href}
                  className="rounded-xl border border-secondary-200 bg-white p-4 text-center transition-shadow hover:shadow-md dark:border-secondary-700 dark:bg-secondary-800"
                >
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                    <option.icon className="h-5 w-5 text-primary-600" />
                  </div>
                  <h3 className="font-medium text-secondary-900 dark:text-white">{option.title}</h3>
                  <p className="mt-1 text-xs text-secondary-500">{option.description}</p>
                  <span className="mt-2 inline-block text-sm font-medium text-primary-600">
                    {option.action}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
