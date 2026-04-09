'use client'

import DataLoading from '@/data/DataLoading'
import { useAuthStore } from '@/zustand/useAuthStore'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminProtectedRoute({
  children,
}: {
  children: React.ReactNode
}) {
  const { user, _hasHydrated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!_hasHydrated) return

    if (!user?.userId || !user.roles.includes('ADMIN')) {
      router.replace('/login')
    }
  }, [_hasHydrated, user, router])

  if (!_hasHydrated || !user || !user.roles.includes('ADMIN')) {
    return <DataLoading />
  }

  return <>{children}</>
}