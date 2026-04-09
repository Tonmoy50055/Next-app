'use client'

import Image from 'next/image'
import { FaWhatsapp } from 'react-icons/fa'
import { FiPhone } from 'react-icons/fi'

export default function ContactHero() {
    return (
        <section className="w-full">
            <div className="max-w-screen-xl mx-auto pb-5 md:pb-16 py-0 md:py-16">
                <div className="w-full flex md:items-center flex-col-reverse md:flex-row gap-10">
                    <div className='p-5 md:p-0 -mt-5 md:mt-0'>
                        <div className="inline-flex items-center gap-2 bg-blue-100 text-secondary px-4 py-1.5 rounded-sm text-sm font-medium mb-4 font-murecho">
                            ✈️ LET’S CONNECT
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Let’s Plan Your <br />
                            <span className="text-secondary">Next Adventure</span> ✈️
                        </h1>

                        <p className="mt-4 text-gray-600 text-base md:text-lg max-w-md">
                            Visit our experience center or reach out instantly — we’re here to
                            make your travel unforgettable.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-8 md:mt-16">
                            <a
                                href="https://wa.me/01898777394"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium cursor-pointer transition"
                            >
                                <FaWhatsapp className="text-lg" />
                                Chat on WhatsApp
                            </a>

                            <a
                                href="tel:+8801898777394"
                                className="flex items-center gap-2 border border-gray-300 hover:border-gray-400 text-gray-800 px-6 py-3 rounded-lg font-medium transition bg-white"
                            >
                                <FiPhone className="text-lg" />
                                Call Now
                            </a>
                        </div>
                    </div>

                    <div className="relative md:-mr-14 ">
                        <div className="w-screen md:w-full md:rounded-2xl md:overflow-hidden relative">
                            <Image
                                src="/media/contact-us/contactus.png"
                                alt="Travelers planning a trip"
                                width={600}
                                height={400}
                                className="w-full h-75 md:h-100 object-cover"
                                priority
                            />

                            <div className="absolute inset-0 bg-linear-to-t md:bg-linear-to-r from-[#F3F4F6] via-[#F3F4F6]/20 to-transparent -mb-1 md:mb-0" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}