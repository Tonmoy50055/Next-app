'use client'

import DataError from '@/data/DataError'
import DataLoading from '@/data/DataLoading'
import { useGetAllAgentPackagesQuery } from '@/redux/api/features/package/packageApi'
import React, { useMemo, useState } from 'react'
import { PackageType, TravelPackage } from '../dashboard/package/type'
import PackageCard from './PackageCard'
import Link from 'next/link'

const packageTypes: PackageType[] = [
  'INTERNATIONAL',
  'DOMESTIC',
  'UMRAH',
  'HAJJ',
]

const OurPackages: React.FC = () => {
  const { data, isLoading } = useGetAllAgentPackagesQuery('')

  const [selectedCategory, setSelectedCategory] = useState<PackageType | 'INTERNATIONAL'>(
    'INTERNATIONAL',
  )

  const filteredPackages = useMemo(() => {
    return data?.replyMessage?.content
      .filter((pkg: TravelPackage) => pkg.packageType === selectedCategory)
      .slice(0, 9)
  }, [selectedCategory, data?.replyMessage?.content])

  if (isLoading) {
    return <DataLoading />
  }

  if (!data?.replyMessage.content) {
    return <DataError message={{ status: 404, details: 'Data not found' }} />
  }

  return (
    <section className='bg-gray-100'>
      <div className='container max-w-screen-xl mx-auto topBottomPadding px-3 sm:px-5'>

        <div className='text-center mb-8'>
          <h1 className='text-xl sm:text-3xl font-bold text-black'>
            Explore All Travel Packages
          </h1>
          <p className='mt-2 text-sm sm:text-base text-gray-600 tracking-wider md:w-[60%] mx-auto'>
            Browse our complete collection of travel packages — Umrah, Hajj,
            Domestic, and International trips designed for every traveler.
          </p>
        </div>

        <div className='flex items-center flex-wrap justify-center gap-2 sm:gap-4 mb-10'>
          {packageTypes?.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedCategory(type)}
              className={`px-3 sm:px-4 py-2 rounded-full cursor-pointer font-semibold ${selectedCategory === type
                ? 'bg-secondary text-white'
                : 'bg-gray-200 text-gray-700'
                }`}
            >
              {type.charAt(0) + type.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
          {filteredPackages.length === 0 ? (
            <p className='col-span-full text-center text-gray-400'>
              No packages found.
            </p>
          ) : (
            filteredPackages.map((pkg: TravelPackage) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))
          )}
        </div>

        <div className='flex justify-center mt-12'>
          <Link
            href={`/packages/${selectedCategory.toLowerCase()}`}
            className='px-8 py-3 bg-white border border-secondary text-secondary font-medium rounded-md hover:bg-secondary! hover:text-white! transition-all! duration-300!'
          >
            View All {selectedCategory.toLowerCase()} Packages
          </Link>
        </div>
      </div>
    </section>
  )
}

export default OurPackages
