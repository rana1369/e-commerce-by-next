import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  resetEmail: string | null;
  setUser: (user: User) => void;
  clearUser: () => void;
  setResetEmail: (email: string) => void;
  clearResetEmail: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      resetEmail: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
      setResetEmail: (email) => set({ resetEmail: email }),
      clearResetEmail: () => set({ resetEmail: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    }
  )
);
