import { IoLocationOutline } from 'react-icons/io5'
import { FaCheck, FaRegClock, FaRegStar } from 'react-icons/fa6'

const ContactDetails = () => {
    return (
        <section className="bg-white border border-gray-200 rounded-xl mx-4 md:mx-0 p-2 md:p-6 mb-16 md:-mr-16">
            <div className="grid md:grid-cols-2 gap-4 md:gap-10 items-center">
                {/* left: Content */}
                <div className="max-w-3xl mx-auto px-4 py-10">
                    <div className="flex items-center gap-2 bg-blue-50 w-fit px-3 py-1.5 rounded-full">
                        <IoLocationOutline className="text-secondary text-sm" />
                        <p className="text-secondary uppercase text-xs font-semibold">Visit us</p>
                    </div>

                    <div className="mt-4">
                        <h2 className="text-3xl font-extrabold font-murecho text-gray-900 leading-snug">
                            Our <span className="text-secondary">Experience</span> Center
                        </h2>
                    </div>

                    <p className="mt-4 text-gray-700 text-base leading-relaxed font-murecho">
                        Drop by to plan your trips, explore packages, and talk to our travel experts in person.
                        Get personalized advice and discover exclusive deals you won’t find online.
                    </p>

                    <div className="mt-8 space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center">
                                <IoLocationOutline className="text-secondary text-2xl" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 text-sm">Location</p>
                                <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                                    E-10/1-2 (9th Floor, East Side) <br />
                                    Paltan China Town <br />
                                    67/1–68 New Paltan, Dhaka, Bangladesh
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center">
                                <FaRegClock className="text-secondary text-2xl" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 text-sm">Hours</p>
                                <p className="mt-1 text-gray-600 text-sm leading-relaxed">
                                    Saturday – Thursday: 10:00 AM – 7:00 PM <br />
                                    Friday: Closed
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center">
                                <FaRegStar className="text-secondary text-2xl" />
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900 text-sm">What to Expect</p>
                                <ul className="mt-2 space-y-2 text-gray-700 text-sm">
                                    <li className="flex items-center gap-2">
                                        <FaCheck className="text-green-600" />
                                        Personalized trip planning
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <FaCheck className="text-green-600" />
                                        Custom itineraries on the spot
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <FaCheck className="text-green-600" />
                                        Exclusive in-office deals
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <FaCheck className="text-green-600" />
                                        Face-to-face consultation with our travel experts
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Map */}
                <div className="w-full h-80 md:h-full rounded-lg overflow-hidden">
                    <iframe
                        className="w-full h-full border-0"
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7304.701918411798!2d90.41317260812683!3d23.734861058566477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13c58baef2acc8d%3A0xe14f1f1e0b1ba701!2sGen%20Z%20Travels!5e0!3m2!1sen!2sbd!4v1775469934193!5m2!1sen!2sbd"
                        title="Experience Center Map"
                    />
                </div>
            </div>
        </section>
    )
}

export default ContactDetails