// sidebar.routes.ts
export const SIDEBAR_ROUTES: Record<string, string> = {
  // admin
  dashboard: '/admin/products',
  products: '/admin/products',
  users: '/admin/users',
  reports: '/admin/reports',
  leads: '/admin/reports/leads',
  'add-product': '/admin/add-product',
  'edit-product': '/admin/edit-product',

  // agent
  // bookings: '/agent/bookings',

  // traveler
  // discover: '/discover',
  // trips: '/my-trips',
  // wishlist: '/wishlist',

  // user
  // home: '/',
  // profile: '/profile',
}

export const SIDEBAR_PATHS = Object.values(SIDEBAR_ROUTES)
