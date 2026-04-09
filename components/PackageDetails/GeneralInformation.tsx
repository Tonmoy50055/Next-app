import { OfferPackageTypes } from '@/types'
import React from 'react'
import { FaClock, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import { IoIosStar } from 'react-icons/io'

interface GeneralInformationProps {
  matchedOfferPackage: OfferPackageTypes | null
}

const GeneralInformation: React.FC<GeneralInformationProps> = ({
  matchedOfferPackage,
}) => {
  return (
    <div className='container max-w-screen-xl mx-auto px-5 py-14 bg-white drop-shadow-xl'>
      <div className='px-0 md:px-8'>
        {/* Title and Price */}
        <div className='md:flex justify-between items-center'>
          <h2 className='flex items-center text-black'>
            <span className='text-2xl md:text-4xl font-bold'>
              {matchedOfferPackage?.title || 'Package Details'}
            </span>
            {/* <span className='hidden md:block ml-5 text-[10px] md:text-sm text-gray-800'>
              <span className='font-bold'>${matchedOfferPackage?.price}</span>
              /per person
            </span> */}
          </h2>
        </div>

        {/* Ratings */}
        <h3 className='mt-3 flex items-center'>
          {Array(5)
            .fill(null)
            .map((_, index) => (
              <IoIosStar
                className='text-yellow-400 text-lg transition-transform duration-300 transform hover:scale-125'
                key={index}
              />
            ))}
          <span className='ml-3 text-sm text-gray-500'> (5 reviews)</span>
        </h3>

        {/* Description */}
        <div className='mt-7'>
          <p className='text-gray-700 text-justify leading-relaxed'>
            {matchedOfferPackage?.tourDescription}
          </p>

          {/* Package Information */}
          <div className='space-y-5 mt-7'>
            <div className='text-gray-600 text-md space-y-3'>
              <p className='flex items-center'>
                <FaClock className='mr-2 text-gray-500 hover:text-prime transition-colors duration-300' />
                <span className='font-semibold mr-1'>Duration:</span>{' '}
                {matchedOfferPackage?.duration}
              </p>
              <p className='flex items-center'>
                <FaMapMarkerAlt className='mr-2 text-gray-500 hover:text-prime transition-colors duration-300' />
                <span className='font-semibold mr-1'>Destination:</span>
                {matchedOfferPackage?.destination}
              </p>
              {/* <p className='flex items-center'>
                <FaDollarSign className='mr-2 text-primary hover:text-indigo-500 transition-colors duration-300' />
                <span className='font-semibold mr-1'>Price:</span> $
                {matchedOfferPackage?.price}
              </p> */}
              <p className='flex items-center font-semibold'>
                <FaStar className='mr-2 text-yellow-400' />
                <span className='font-semibold mr-1'>Rating:</span>
                {matchedOfferPackage?.rating} / 5
              </p>
            </div>
          </div>

          {/* Inclusions Section */}
          <div className='space-y-5 mt-10'>
            <h3 className='text-xl font-semibold mb-4'>Inclusions</h3>
            <ul className='list-disc list-inside text-gray-700 space-y-2'>
              {matchedOfferPackage?.inclusions?.map((inclusion, index) => (
                <li
                  key={index}
                  className='hover:text-indigo-500 transition-colors duration-300'
                >
                  {inclusion}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeneralInformation
