import { SiGoogleforms } from "react-icons/si"
import { IoMdOptions } from "react-icons/io"
import { HiArrowLongRight } from "react-icons/hi2"
import { MdSupportAgent } from "react-icons/md"
import { FaPlaneDeparture } from "react-icons/fa6"


const AirTicketHowItWorks = () => {
    return (
        <div id="howItWorks" className="mb-16 px-5 md:px-0">
            <h2 className="text-gray-900 text-lg md:text-xl font-semibold text-center mb-8">How It Works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="flex items-center text-center gap-4">
                    <div className="w-12 min-w-12 h-12 border border-secondary p-1 rounded-full flex items-center justify-center text-secondary text-lg font-bold">
                        <SiGoogleforms /> 
                    </div>

                    <div className="text-left">
                        <h3 className="text-gray-900 text-md md:text-lg font-medium">Submit Request</h3>
                        <p className="text-gray-500 text-sm">
                            Fill out the form with your trip details.
                        </p>
                    </div>

                    <HiArrowLongRight className="text-2xl sm:text-5xl" />
                </div>

                <div className="flex items-center text-center gap-4">
                    <div className="w-12 min-w-12 h-12 border border-secondary p-1 rounded-full flex items-center justify-center text-secondary text-lg font-bold">
                        <MdSupportAgent />
                    </div>

                    <div className="text-left">
                        <h3 className="text-gray-900 text-md md:text-lg font-medium">Agent Contact</h3>
                        <p className="text-gray-500 text-sm">
                            Our expert will reach out to you.
                        </p>
                    </div>

                    <HiArrowLongRight className="text-2xl sm:text-5xl" />
                </div>

                <div className="flex items-center text-center gap-4">
                    <div className="w-12 min-w-12 h-12 border border-secondary p-1 rounded-full flex items-center justify-center text-secondary text-lg font-bold">
                        <IoMdOptions />
                    </div>

                    <div className="text-left">
                        <h3 className="text-gray-900 text-md md:text-lg font-medium">Best Deals</h3>
                        <p className="text-gray-500 text-sm">
                            We share the best flight options.
                        </p>
                    </div>

                    <HiArrowLongRight className="text-2xl sm:text-5xl" />
                </div>

                <div className="flex items-center text-center gap-4">
                    <div className="w-12 min-w-12 h-12 border border-secondary p-1 rounded-full flex items-center justify-center text-secondary text-lg font-bold">
                        <FaPlaneDeparture />
                    </div>

                    <div className="text-left">
                        <h3 className="text-gray-900 text-md md:text-lg font-medium">Confirm & Fly</h3>
                        <p className="text-gray-500 text-sm">
                            You confirm and we handle the rest.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AirTicketHowItWorks