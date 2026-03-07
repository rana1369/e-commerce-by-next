'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui';
import { useVerifyResetCode, useForgotPassword } from '@/features/auth/hooks/useAuth';
import { useAuthStore } from '@/store/authStore';
import { ROUTES } from '@/lib/constants';

const EXPIRY_TIME = 5 * 60; // 5 minutes in seconds

export default function VerifyCodePage() {
  const router = useRouter();
  const resetEmail = useAuthStore((state) => state.resetEmail);
  const verifyResetCode = useVerifyResetCode();
  const forgotPassword = useForgotPassword();

  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(EXPIRY_TIME);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!resetEmail) {
      router.push(ROUTES.FORGOT_PASSWORD);
    }
  }, [resetEmail, router]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newCode = pastedData.split('').concat(Array(6 - pastedData.length).fill(''));
    setCode(newCode);

    const nextEmptyIndex = newCode.findIndex((digit) => !digit);
    if (nextEmptyIndex === -1) {
      inputRefs.current[5]?.focus();
    } else {
      inputRefs.current[nextEmptyIndex]?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resetCode = code.join('');
    if (resetCode.length === 6) {
      verifyResetCode.mutate({ resetCode });
    }
  };

  const handleResend = () => {
    if (resetEmail) {
      forgotPassword.mutate({ email: resetEmail });
      setTimeLeft(EXPIRY_TIME);
    }
  };

  const maskedEmail = resetEmail
    ? resetEmail.replace(/(.{2})(.*)(@.*)/, '$1***$3')
    : 'your email';

  return (
    <div className="min-h-screen bg-secondary-50 dark:bg-secondary-900">
      <div className="container-custom py-12">
        <div className="mx-auto max-w-md">
          <div className="rounded-2xl bg-white p-8 shadow-xl dark:bg-secondary-800">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
                Verify Reset Code
              </h1>
              <p className="mt-2 text-secondary-600 dark:text-secondary-400">
                We've sent a verification code to your email address
              </p>
              <p className="mt-1 text-sm font-medium text-primary-600">{maskedEmail}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="mb-3 block text-center text-sm font-medium text-secondary-700 dark:text-secondary-300">
                  Enter 6-digit verification code
                </label>
                <div className="flex justify-center gap-2">
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {inputRefs.current[index] = el}}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onPaste={handlePaste}
                      className="h-12 w-12 rounded-lg border border-secondary-300 bg-white text-center text-lg font-semibold text-secondary-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-secondary-600 dark:bg-secondary-700 dark:text-white"
                    />
                  ))}
                </div>
                <p className="mt-3 text-center text-sm">
                  Code expires in{' '}
                  <span className={`font-semibold ${timeLeft <= 60 ? 'text-red-500' : 'text-primary-600'}`}>
                    {formatTime(timeLeft)}
                  </span>
                </p>
              </div>

              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={code.join('').length !== 6}
                isLoading={verifyResetCode.isPending}
              >
                Verify Code
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-secondary-600 dark:text-secondary-400">
                Didn't receive the code?{' '}
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={forgotPassword.isPending}
                  className="font-medium text-primary-600 hover:text-primary-700 disabled:opacity-50"
                >
                  Resend Code
                </button>
              </p>
            </div>

            <div className="mt-6 text-center">
              <Link
                href={ROUTES.LOGIN}
                className="inline-flex items-center gap-2 text-sm text-secondary-600 hover:text-primary-600 dark:text-secondary-400"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
