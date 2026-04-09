import Image from 'next/image'
import { IoArrowForward, IoTicketOutline } from 'react-icons/io5'
import { MdOutlinePlayCircle } from 'react-icons/md'
import { GiElectric } from "react-icons/gi"
import { FaTags } from 'react-icons/fa6'
import { BiSupport } from 'react-icons/bi'
import { GoGlobe } from "react-icons/go";

export default function AirTicketHero() {
    return (
        <section>
            <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between gap-8 md:gap-16">
                <div className="w-full md:w-1/2 order-1 md:order-2 relative h-64 md:h-96">
                    <Image
                        src="/media/airticket/airticket.png"
                        alt="airplane"
                        fill
                        className="object-cover"
                    />

                    <div className="absolute inset-0 bg-linear-to-r from-[#F3F4F6] via-[#F3F4F6]/10 to-transparent" />
                    <div className="absolute inset-0 bg-linear-to-t from-[#F3F4F6] via-[#F3F4F6]/10 to-transparent" />
                </div>

                <div className="mt-10 w-full md:w-1/2 order-2 md:order-1 flex flex-col items-start px-5 md:px-0">
                    <span className="flex items-center gap-1 w-fit tracking-wide bg-blue-100 text-secondary px-4 py-1 rounded-full text-xs">
                        <IoTicketOutline />
                        AIR TICKET REQUEST
                    </span>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-4">
                        Book Your <span className="text-secondary">Air Ticket</span> ✈️
                    </h1>

                    <p className="text-gray-600 text-xs sm:text-sm md:text-base font-medium mt-4 max-w-md">
                        Get the best fares for domestic & international flights—handled by our experts.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-2 lg:gap-4 mt-6 w-full">
                        <a
                            href="#airTicketForm"
                            className="flex items-center justify-center gap-1 bg-secondary text-white px-4 lg:px-6 py-3 rounded-lg w-full sm:w-auto"
                        >
                            Request Ticket
                            <IoArrowForward className="mt-1" />
                        </a>

                        <a
                            href="#howItWorks"
                            className="flex items-center justify-center gap-1 bg-white px-4 lg:px-6 py-3 rounded-lg w-full sm:w-auto"
                        >
                            How it works
                            <MdOutlinePlayCircle className="mt-1" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-16 md:mt-0 grid gap-3 
                grid-cols-[repeat(auto-fit,minmax(200px,1fr))] 
                bg-white w-full shadow-lg p-3 rounded-lg">
                <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-green-500 rounded-full">
                        <FaTags className="text-xl text-white" />
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 text-sm">Best Price Deals</h4>
                        <p className="text-gray-600 text-xs">We find the best fares for you.</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-sky-500 rounded-full">
                        <BiSupport className="text-xl text-white" />
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 text-sm">Personalized Support</h4>
                        <p className="text-gray-600 text-xs">Talk to real travel experts.</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-yellow-500 rounded-full">
                        <GiElectric className="text-xl text-white" />
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 text-sm">Fast Confirmation</h4>
                        <p className="text-gray-600 text-xs">Quick response, faster booking</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-violet-500 rounded-full">
                        <GoGlobe className="text-xl text-white" />
                    </div>
                    <div>
                        <h4 className="font-medium text-gray-900 text-sm">Global Coverage</h4>
                        <p className="text-gray-600 text-xs">Domestic & international flights.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}