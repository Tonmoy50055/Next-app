// sidebar.routes.ts
export const SIDEBAR_ROUTES: Record<string, string> = {
  // admin
  dashboard: '/admin',
  users: '/admin/users',
  reports: '/admin/reports',
  leads: '/admin/reports/leads',
  'add-package': '/admin/add-package',
  'edit-package': '/admin/edit-package',
  'add-country': '/admin/add-country',
  settings: '/settings',

  // agent
  bookings: '/agent/bookings',

  // traveler
  discover: '/discover',
  trips: '/my-trips',
  wishlist: '/wishlist',

  // user
  home: '/',
  profile: '/profile',
}

export const SIDEBAR_PATHS = Object.values(SIDEBAR_ROUTES)
