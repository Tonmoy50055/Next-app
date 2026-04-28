import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

import { verifyToken } from '@/data/verifyToken'

type Role = 'ADMIN' | 'AGENT' | 'USER'

const ROLE_RULES: Record<string, Role[]> = {
  '/dashboard/admin': ['ADMIN'],
  '/dashboard/agent': ['AGENT'],
}

function deny(req: NextRequest) {
  const res = NextResponse.redirect(new URL('/login', req.url))
  res.cookies.set('token', '', {
    expires: new Date(0),
    path: '/',
  })
  return res
}

function getMatchedRole(pathname: string): Role[] | null {
  for (const route in ROLE_RULES) {
    if (pathname.startsWith(route)) {
      return ROLE_RULES[route]
    }
  }
  return null
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const token = req.cookies.get('token')?.value

  if (!token) return deny(req)

  try {
    const decoded: any = verifyToken(token)
    const roles: Role[] = decoded?.roles || []

    if (!roles.length) return deny(req)

    const requiredRoles = getMatchedRole(pathname)

    if (!requiredRoles) {
      return NextResponse.next()
    }

    const hasAccess = roles.some((r) => requiredRoles.includes(r))
    if (!hasAccess) return deny(req)

    return NextResponse.next()
  } catch {
    return deny(req)
  }
}

export const config = {
  matcher: ['/dashboard/:path*'],
}