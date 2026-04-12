import React from 'react'
import { IoMdCall } from 'react-icons/io'
import { MdMail } from 'react-icons/md'

const Topbar = () => {
    return (
        <div className='bg-accent p-2 w-full px-5 2xl:px-0'>
            <div className='flex items-center justify-between max-w-screen-2xl mx-auto'>
                <div className='flex items-center gap-2'>
                    <div className='flex items-center gap-1'>
                        <IoMdCall className='text-primary' />
                        <p className='text-sm font-medium text-gray-900'>+880 1700 777 394</p>
                    </div>
                    <div>|</div>
                    <div className='flex items-center gap-1'>
                        <MdMail className='text-primary' />
                        <p className='text-sm font-medium text-gray-900'>utech@gmail.com</p>
                    </div>
                </div>
                <div className='flex items-center gap-2 text-sm font-medium text-gray-900'>
                    <div className='cursor-pointer'>Sign Up</div>
                    <div>|</div>
                    <div className='cursor-pointer'>Sign In</div>
                </div>
            </div>
        </div>
    )
}

export default Topbar