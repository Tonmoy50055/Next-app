'use client'

import { useRouter } from 'next/navigation'
import { TravelPackage } from '../dashboard/package/type'
import Image from 'next/image'
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa'

type Props = {
    pkg: TravelPackage
}

const PackageCard = ({ pkg }: Props) => {
    const router = useRouter()

    const handleNavigate = () => {
        router.push(`/package-details/${pkg.id}`)
    }

    return (
        <div
            className="relative bg-white shadow-lg rounded-xl overflow-hidden flex flex-col hover:shadow-sm cursor-pointer transition-all! duration-300!"
            onClick={handleNavigate}
        >
            <div className="relative h-52 w-full bg-gray-200">
                {pkg.attachments && pkg.attachments.length > 0 ? (
                    <Image
                        src={pkg.attachments[0]}
                        alt={pkg.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400 text-5xl">
                        🏖️
                    </div>
                )}
                <div className='absolute inset-0 bg-linear-to-t from-black/50 to-transparent' />
            </div>

            <div className="p-5 flex flex-col grow space-y-3">

                <h2 className="text-sm md:text-base font-bold font-murecho! text-gray-900">
                    {pkg.title}
                </h2>

                <div className="flex items-center gap-2 text-gray-600 text-sm md:text-base">
                    <FaMapMarkerAlt className="text-[#00026E]" />
                    <span>{pkg?.places}, {pkg.country}</span>
                </div>

                <div className="flex items-center gap-1">
                    <FaClock className="text-[#00026E]" />
                    <span>{pkg?.duration}</span>
                </div>

                <div className="text-[#00026E] font-bold text-sm md:text-base">
                    {pkg?.startPrice ?
                        <p>BDT {pkg?.startPrice.toLocaleString()}</p>
                        :
                        <p>Price On Request</p>
                    }
                </div>

                <button
                    onClick={handleNavigate}
                    className="w-full py-2 bg-[#00026E] hover:bg-indigo-800 text-white font-bold rounded-md transition-all! duration-500! ease-in-out cursor-pointer mt-2"
                >
                    Explore Now
                </button>
            </div>
        </div>
    )
}

export default PackageCard