
export const SIDEBAR_ROUTES: Record<string, string> = {
  // admin
  dashboard: '/admin/products',
  products: '/admin/products',
  categories: '/admin/categories',
  specialCategories: '/admin/special-categories',

  // // agent
  orders:'/agent/pendingorder',
  pending: '/agent/pendingorder',
  confirm: '/agent/confirmorder',
  deliver: '/agent/dekiverorder',
  cancel:'/agent/canceledorder'

}

export const SIDEBAR_PATHS = Object.values(SIDEBAR_ROUTES)
