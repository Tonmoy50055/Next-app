'use client'

import DataLoading from '@/data/DataLoading'
import { useAuthStore } from '@/zustand/useAuthStore'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo } from 'react'

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, _hasHydrated } = useAuthStore()
  const router = useRouter()

  const shouldRedirect = useMemo(() => {
    return _hasHydrated && !user?.userId
  }, [_hasHydrated, user])

  useEffect(() => {
    if (shouldRedirect) {
      router.replace('/login')
    }
  }, [shouldRedirect, router])

  if (!_hasHydrated || !user) {
    return <DataLoading />
  }

  return <>{children}</>
}
