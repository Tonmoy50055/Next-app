import { FiSearch } from 'react-icons/fi'
import { GoHeart } from 'react-icons/go'
import { IoPersonOutline } from 'react-icons/io5'
import { BsHandbag } from "react-icons/bs"
import Link from 'next/link'

const navItems = ['New In', 'Shop', 'Dresses', 'Tops', 'Accessories', 'Sale'];

const navActionClass = "p-3 cursor-pointer bg-gray-100 rounded-xl border border-transparent hover:border-primary group transition-all! duration-300";
const navActionItemClass = "text-gray-900 text-xl group-hover:text-primary! transition-all! duration-300!";

const Navbar = () => {
    return (
        <nav className="bg-white border-b border-gray-100 shadow w-full px-5 2xl:px-0">
            <div className='grid grid-cols-3 items-center max-w-screen-2xl mx-auto py-1 h-14 2xl:h-16'>
                <div className="flex justify-start">
                    <h1 className='text-2xl font-semibold font-cursive tracking-wider text-primary'><Link href="/">Orizo</Link></h1>
                </div>

                <div className="flex justify-center h-full">
                    <ul className='flex items-center gap-4 2xl:gap-6 h-full'>
                        {navItems.map((item) => (
                            <li
                                key={item}
                                className='h-full flex items-center justify-center text-base cursor-pointer border-b-2 border-transparent hover:border-primary hover:text-primary transition-all! duration-300!'
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='flex items-center justify-end gap-2'>
                    <div className="relative w-48 2xl:w-56 hidden lg:block">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                            <FiSearch className="text-gray-400 text-lg" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-gray-100 py-2.5 pl-10 pr-4 rounded-xl placeholder:text-gray-500 text-sm outline-none border border-transparent focus:border-gray-200 focus:bg-white transition-all duration-200"
                        />
                    </div>

                    <div className={navActionClass}>
                        <IoPersonOutline className={navActionItemClass} />
                    </div>
                    <div className={navActionClass}>
                        <GoHeart className={navActionItemClass} />
                    </div>
                    <div className={navActionClass}>
                        <BsHandbag className={navActionItemClass} />
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar