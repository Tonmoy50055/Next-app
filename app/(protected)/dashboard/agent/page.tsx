import { redirect } from 'next/navigation'

const page = () => {
    return redirect('/dashboard/agent/pendingorder')
}

export default page