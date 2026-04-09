'use client'

import { TUser } from '@/zustand/useAuthStore'
import { useEffect, useState } from 'react'

export function useSession() {
  const [session, setSession] = useState<{
    user: TUser | null
    loading: boolean
  }>({
    user: null,
    loading: true,
  })

  useEffect(() => {
    fetch('/api/auth/session')
      .then((res) => res.json())
      .then((data) => {
        setSession({ user: data.user, loading: false })
      })
      .catch(() => setSession({ user: null, loading: false }))
  }, [])
  return session
}
