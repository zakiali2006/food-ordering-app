import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile } from '../types/models';

interface AuthStoreType {
  isAuthenticated: boolean;
  hasSeenOnboarding: boolean;
  user: UserProfile;
  login: (email: string, password?: string) => boolean;
  signup: (name: string, email: string, password?: string) => boolean;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  setOnboardingSeen: (seen: boolean) => void;
}

const defaultUser: UserProfile = {
  id: 'user_1',
  name: 'Marvis Ighedosa',
  email: 'dosamarvis@gmail.com',
  phone: '+234 9011039271',
  address: 'No 15 uti street off ovie palace road effurun delta state',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
};

export const useAuthStore = create<AuthStoreType>()(
  persist(
    (set) => ({
      isAuthenticated: true,
      hasSeenOnboarding: true,
      user: defaultUser,

      login: (email: string) => {
        set((state) => ({
          isAuthenticated: true,
          user: {
            ...state.user,
            email: email || state.user.email,
          },
        }));
        return true;
      },

      signup: (name: string, email: string) => {
        set((state) => ({
          isAuthenticated: true,
          user: {
            ...state.user,
            name: name || state.user.name,
            email: email || state.user.email,
          },
        }));
        return true;
      },

      logout: () => {
        set({ isAuthenticated: false });
      },

      updateProfile: (newData) => {
        set((state) => ({
          user: { ...state.user, ...newData },
        }));
      },

      setOnboardingSeen: (seen) => {
        set({ hasSeenOnboarding: seen });
      },
    }),
    {
      name: 'food-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
