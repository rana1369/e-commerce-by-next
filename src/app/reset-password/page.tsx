'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Key, Eye, EyeOff, Lock, ArrowLeft, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, Input } from '@/components/ui';
import { useResetPassword } from '@/features/auth/hooks/useAuth';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/lib/constants';

const resetPasswordSchema = z.object({
  newPassword: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

const passwordRequirements = [
  { label: 'At least 8 characters', test: (p: string) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p: string) => /[A-Z]/.test(p) },
  { label: 'One number', test: (p: string) => /\d/.test(p) },
];

export default function ResetPasswordPage() {
  const router = useRouter();
  const resetEmail = useAuthStore((state) => state.resetEmail);
  const resetPassword = useResetPassword();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const watchPassword = watch('newPassword', '');

  useEffect(() => {
    if (!resetEmail) {
      router.push(ROUTES.FORGOT_PASSWORD);
    }
  }, [resetEmail, router]);

  const onSubmit = (data: ResetPasswordForm) => {
    if (!resetEmail) return;
    resetPassword.mutate({
      email: resetEmail,
      newPassword: data.newPassword,
    });
  };

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-12">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl bg-white p-8 shadow-xl dark:bg-secondary-800">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                <Key className="h-8 w-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
                Reset Password
              </h1>
              <p className="mt-2 text-secondary-600 dark:text-secondary-400">
                Enter your email address and new password to reset your account password.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="label">Email Address</label>
                <input
                  type="email"
                  value={resetEmail || ''}
                  disabled
                  className="input bg-secondary-50 dark:bg-secondary-700"
                />
              </div>

              <div>
                <Input
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter new password"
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
                  {...register('newPassword')}
                  error={errors.newPassword?.message}
                />

                <ul className="mt-3 space-y-1.5">
                  {passwordRequirements.map((req) => (
                    <li
                      key={req.label}
                      className={cn(
                        'flex items-center gap-2 text-xs',
                        req.test(watchPassword) ? 'text-green-600' : 'text-secondary-400'
                      )}
                    >
                      <Check
                        className={cn(
                          'h-3 w-3',
                          req.test(watchPassword) ? 'opacity-100' : 'opacity-30'
                        )}
                      />
                      {req.label}
                    </li>
                  ))}
                </ul>
              </div>

              <Input
                label="Confirm New Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm new password"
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
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
              />

              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={resetPassword.isPending}
              >
                Reset Password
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
          </div>
        </div>
      </div>
    </div>
  );
}
