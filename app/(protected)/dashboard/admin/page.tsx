import { redirect } from 'next/navigation'

const page = () => {
  return redirect('/dashboard/admin/products')
}

export default page