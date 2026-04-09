'use client'

import { FiPhone, FiMail, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

export default function ContactCards() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 px-4 lg:px-0 pb-8 md:pb-16 md:-mr-16">
            <div className="bg-white flex items-start gap-4 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-300">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-secondary mb-4">
                    <FiPhone className="text-xl" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Call Us</p>
                    <h4 className="font-semibold text-sm text-gray-900 mt-1">
                        +880 1898 777 394
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                        10 AM – 7 PM (Everyday)
                    </p>
                </div>
            </div>

            <div className="bg-white flex items-start gap-2 rounded-2xl p-4 shadow-sm hover:shadow-md transition duration-300">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-secondary mb-4">
                    <FaWhatsapp className="text-xl" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">WhatsApp</p>
                    <h4 className="font-semibold text-nowrap text-sm text-gray-900 mt-1">
                        Instant Chat Support
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                        Fastest way to reach us
                    </p>
                </div>
            </div>

            <div className="bg-white flex items-start gap-2 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-300">
                <div className="w-12 h-10 min-w-10 flex items-center justify-center rounded-full bg-blue-50 text-secondary mb-4">
                    <FiMail className="text-xl" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Email Us</p>
                    <h4 className="font-semibold text-gray-900 text-sm mt-1">
                        info.genztravels@gmail.com
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                        Response within 24 hrs
                    </p>
                </div>
            </div>

            <div className="bg-white flex items-start gap-4 rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-300">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-secondary mb-4">
                    <FiClock className="text-xl" />
                </div>
                <div>
                    <p className="text-sm text-gray-500">Business Hours</p>
                    <h4 className="font-semibold text-sm text-gray-900 mt-1">
                        10 AM – 7 PM
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                        Sat – Thu (Closed Friday)
                    </p>
                </div>
            </div>
        </div>
    )
}


