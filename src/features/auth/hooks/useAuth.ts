import { useMutation } from '@tanstack/react-query';
import { setCookie, deleteCookie, getCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authService, getErrorMessage } from '@/services';
import { useAuthStore } from '@/store/authStore';
import type { SignUpRequest, SignInRequest, ForgotPasswordRequest, VerifyResetCodeRequest, ResetPasswordRequest, User } from '@/types';
import { ROUTES } from '@/lib/constants';

export function useSignUp() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (data: SignUpRequest) => authService.signUp(data),
    onSuccess: (data) => {
      if (data.token) {
        setCookie('token', data.token, { maxAge: 60 * 60 * 24 * 7 });
        if (data.user) {
          setCookie('user', JSON.stringify(data.user), { maxAge: 60 * 60 * 24 * 7 });
          setUser(data.user);
        }
        toast.success('Account created successfully!');
        router.push(ROUTES.HOME);
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useSignIn() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);

  return useMutation({
    mutationFn: (data: SignInRequest) => authService.signIn(data),
    onSuccess: (data) => {
      if (data.token) {
        setCookie('token', data.token, { maxAge: 60 * 60 * 24 * 7 });
        if (data.user) {
          setCookie('user', JSON.stringify(data.user), { maxAge: 60 * 60 * 24 * 7 });
          setUser(data.user);
        }
        toast.success('Welcome back!');
        router.push(ROUTES.HOME);
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useForgotPassword() {
  const router = useRouter();
  const setResetEmail = useAuthStore((state) => state.setResetEmail);

  return useMutation({
    mutationFn: (data: ForgotPasswordRequest) => authService.forgotPassword(data),
    onSuccess: (data, variables) => {
      setResetEmail(variables.email);
      toast.success(data.message || 'Reset code sent to your email');
      router.push(ROUTES.VERIFY_CODE);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useVerifyResetCode() {
  const router = useRouter();

  return useMutation({
    mutationFn: (data: VerifyResetCodeRequest) => authService.verifyResetCode(data),
    onSuccess: () => {
      toast.success('Code verified successfully');
      router.push(ROUTES.RESET_PASSWORD);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useResetPassword() {
  const router = useRouter();
  const setUser = useAuthStore((state) => state.setUser);
  const clearResetEmail = useAuthStore((state) => state.clearResetEmail);

  return useMutation({
    mutationFn: (data: ResetPasswordRequest) => authService.resetPassword(data),
    onSuccess: (data) => {
      if (data.token) {
        setCookie('token', data.token, { maxAge: 60 * 60 * 24 * 7 });
        clearResetEmail();
        toast.success('Password reset successfully');
        router.push(ROUTES.HOME);
      }
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const clearUser = useAuthStore((state) => state.clearUser);

  return () => {
    deleteCookie('token');
    deleteCookie('user');
    clearUser();
    toast.success('Logged out successfully');
    router.push(ROUTES.LOGIN);
  };
}

export function useCurrentUser(): User | null {
  const user = useAuthStore((state) => state.user);
  
  if (user) return user;
  
  if (typeof window !== 'undefined') {
    const userCookie = getCookie('user');
    if (userCookie) {
      try {
        return JSON.parse(userCookie as string);
      } catch {
        return null;
      }
    }
  }
  
  return null;
}

export function useIsAuthenticated(): boolean {
  if (typeof window !== 'undefined') {
    const token = getCookie('token');
    return !!token;
  }
  return false;
}
