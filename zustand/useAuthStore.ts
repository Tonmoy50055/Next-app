'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { baseApi } from '@/redux/api/baseApi'


export type UserRole = 'ADMIN' | 'USER' | 'MODERATOR';

export type TUser = {
  roles: UserRole[]
  userId: number
  username: string
  sub: string
  iat: number
  exp: number
}

type TAuthState = {
  user: TUser | null
  token: string | null
  _hasHydrated: boolean
  setHasHydrated: (state: boolean) => void

  setUser: (payload: { user: TUser; token: string }) => void
  logout: () => void
}

export const useAuthStore = create<TAuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      _hasHydrated: false, // Start at false

      setHasHydrated: (state) => set({ _hasHydrated: state }),

      setUser: ({ user, token }) => set({ user, token }),
      logout: () => {
        baseApi.util.resetApiState()
        set({ user: null, token: null })
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      // This function runs once the storage is fully loaded into the store
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),
    },
  ),
)
