import React from 'react'
import { IoMdCall } from 'react-icons/io'
import { MdMail } from 'react-icons/md'
import Link from 'next/link'

const Topbar = () => {
    return (
        <div className='bg-accent p-2 w-full px-5 2xl:px-0'>
            <div className='flex items-center justify-between max-w-screen-2xl mx-auto'>
                <div className='flex items-center gap-2'>
                    <a
                        href="https://wa.me/8801700777394"
                        target='_blank'
                        rel="noopener noreferrer"
                        className='flex items-center gap-1'>
                        <IoMdCall className='text-primary' />
                        <p className='text-sm font-medium text-gray-900'>+880 1700 777 394</p>
                    </a>
                    <div>|</div>
                    <a
                        href="https://mail.google.com/?view=cm&fs=1&to=utech@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className='flex items-center gap-1'>
                        <MdMail className='text-primary' />
                        <p className='text-sm font-medium text-gray-900'>utech@gmail.com</p>
                    </a>
                </div>
                <div className='flex items-center gap-2 text-sm font-medium text-gray-900'>
                    <div className='cursor-pointer'><Link href="/login">Sign In</Link></div>
                    <div>|</div>
                    <div className='cursor-pointer'><Link href="/register">Sign Up</Link></div>
                </div>
            </div>
        </div>
    )
}

export default Topbar