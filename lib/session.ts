// lib/session.ts
import { cookies } from 'next/headers'
import { verifyToken } from '@/data/verifyToken'
import { TUser } from '@/zustand/useAuthStore'

export async function getAuthToken(): Promise<string | null> {
  const token = (await cookies()).get('access_token')?.value
  return token || null
}

export async function getSession(): Promise<{
  user: TUser
  token: string
} | null> {
  const token = await getAuthToken()
  if (!token) return null

  // decode and verify JWT
  const user = verifyToken(token)

  if (!user) return null

  // check expiration
  const isExpired = Date.now() >= user.exp * 1000
  if (isExpired) return null

  return { user, token }
}
