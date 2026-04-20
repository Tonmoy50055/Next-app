'use client'

import Link from 'next/link'
import { handleClickOnPageTop } from '@/data/HandleOnTop'


const page = () => {

    return (
        <nav className={`fixed top-0 z-99 w-full h-16 flex items-center justify-center bg-white drop-shadow-xl`}>
            <div className='w-full flex items-center justify-between py-2 horizantalPadding'>
                <Link
                    href='/dashboard'
                    onClick={() => handleClickOnPageTop()}>
                    <h1 className='font-cursive text-3xl text-primary'>Orizo</h1>
                </Link>
            </div>
        </nav>
    )
}

export default page