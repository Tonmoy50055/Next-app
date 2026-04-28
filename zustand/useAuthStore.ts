'use client'

import { create } from 'zustand'
import { createJSONStorage,persist } from 'zustand/middleware'

import { baseApi } from '@/redux/api/baseApi'

export type UserRole = 'ADMIN' | 'USER' | 'AGENT'

export type TUser = {
  userId: number
  username: string
  contactNumber: string
  roles: UserRole[]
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
      _hasHydrated: false,

      setHasHydrated: (state) => set({ _hasHydrated: state }),

      setUser: ({ user, token }) => {
        set({ user, token })
      },

      logout: () => {
        baseApi.util.resetApiState()
        // clear Zustand
        set({
          user: null,
          token: null,
          _hasHydrated: true,
        })
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),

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