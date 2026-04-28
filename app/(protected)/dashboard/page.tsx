import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import { verifyToken } from '@/data/verifyToken'

export default async function DashboardPage() {
  const token = (await cookies()).get('token')?.value

  if (!token) {
    redirect('/login')
  }
  let decoded = null

  try {
    decoded = token ? verifyToken(token) : null
  } catch {
    decoded = null
  }

  const roles = decoded?.roles || []

  if (!roles) {
    redirect('/login')
  }

  if (roles.includes('ADMIN')) {
    redirect('/dashboard/admin')
  }

  if (roles.includes('AGENT')) {
    redirect('/dashboard/agent')
  }

  redirect('/')
}
