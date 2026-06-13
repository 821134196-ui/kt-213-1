import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../../shared/types';
import { api } from '@/utils/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (phone: string, password: string) => Promise<void>;
  register: (phone: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

interface LoginResponse {
  user: User;
  token: string;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (phone: string, password: string) => {
        const data = await api.post<LoginResponse>('/auth/login', {
          phone,
          password,
        });
        set({
          user: data.user,
          token: data.token,
          isAuthenticated: true,
        });
        localStorage.setItem('token', data.token);
      },

      register: async (phone: string, password: string, name: string) => {
        const data = await api.post<LoginResponse>('/auth/register', {
          phone,
          password,
          name,
          role: 'customer',
        });
        set({
          user: data.user,
          token: data.token,
          isAuthenticated: true,
        });
        localStorage.setItem('token', data.token);
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
        localStorage.removeItem('token');
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.token) {
          localStorage.setItem('token', state.token);
        }
      },
    }
  )
);

export default useAuthStore;
