'use client'

import Image from 'next/image'
import Link from 'next/link'
import { handleClickOnPageTop } from '@/data/HandleOnTop'
import GenZTravel from '@/public/media/logo/GenZ_Travels_Logo.png'
import AuthButton from '@/components/Navbar/AuthButton'
import { useAuthStore } from '@/zustand/useAuthStore'


const page = () => {
    const user = useAuthStore((state) => state.user)

    return (
        <nav className={`fixed top-0 z-99 w-full h-16 flex items-center justify-center bg-white drop-shadow-xl`}>
            <div className='w-full flex items-center justify-between py-2 horizantalPadding'>
                <Link href='/dashboard/admin/add-package' onClick={() => handleClickOnPageTop()}>
                    <Image
                        src={GenZTravel}
                        width={120}
                        height={120}
                        className='w-32 h-auto'
                        alt='GenZTravels'
                    />
                </Link>

                <AuthButton user={user} />
            </div>
        </nav>
    )
}

export default page