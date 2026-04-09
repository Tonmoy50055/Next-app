'use client'
import DataError from '@/data/DataError'
import { generatePackageJSONLD } from '@/lib/jsonld/package'
import { usePackageByIDQuery } from '@/redux/api/features/package/packageApi'
import Image from 'next/image'
import { useState } from 'react'
import JSONLD from '../Markup-Schema/jsonld'
import GeneralInformation from './GeneralInformation'
import LocationMap from './Location'
import PackageDetailsButtons from './PackageDetailsButtons'
import Reviews from './Reviews'
import TourPlan from './TourPlan'

export type ValueType = 'Information' | 'Tour Plan' | 'Reviews' | 'Location'

export default function PackageDetails({ packageId }: { packageId?: string }) {
  const [value, setValue] = useState<ValueType>('Information')
  const {
    data: OfferPackageByID,
    isLoading,
    isError,
    error,
  } = usePackageByIDQuery({ packId: packageId }, { skip: !packageId })

  if (!isLoading && isError && !OfferPackageByID?._id) {
    const statusCode = error && 'status' in error ? error.status : 404
    return (
      <DataError message={{ status: statusCode, details: 'Data not found' }} />
    )
  }
  const { title, region, tourPlan, image, latitude, longitude } =
    OfferPackageByID?.data ?? {}

  const contentMap: { [key in ValueType]: React.ReactNode } = {
    Information: (
      <GeneralInformation matchedOfferPackage={OfferPackageByID?.data} />
    ),
    'Tour Plan': <TourPlan matchedTourPlan={tourPlan} />,
    Reviews: <Reviews />,
    Location: (
      <LocationMap
        locationData={{
          latitude: latitude,
          longitude: longitude,
        }}
      />
    ),
  }
  
  return (
    <>
      <JSONLD
        data={generatePackageJSONLD(OfferPackageByID?.data ?? {})}
        key={JSON.stringify(OfferPackageByID?.data._id)}
      />
      <div className='min-h-screen'>
        {/* Banner Section */}
        <div className='relative w-full h-screen 2xl:h-[50vh] flex items-center justify-between'>
          <div className='w-full'>
            <Image
              width={1920}
              height={1080}
              className='w-full h-screen 2xl:h-[50vh] object-cover object-center rounded-lg'
              src={image}
              alt={title}
            />
          </div>
          <div className='absolute bg-black/65 text-white inset-0 w-full h-full flex flex-col items-center justify-center text-center'>
            <p className='text-4xl md:text-5xl xl:text-6xl font-bold'>
              {region || 'Asia'}
            </p>
            <p className='mt-5 font-satisfy text-2xl xl:text-4xl'>
              Amazing Tour in {title}
            </p>
          </div>
          <div className='w-full absolute inset-0 flex items-end max-w-screen-xl mx-auto'>
            <div className='w-full'>
              <PackageDetailsButtons setValue={setValue} value={value} />
            </div>
          </div>
        </div>
        <div className='max-w-screen-xl mx-auto horizantalPaddingFromMd'>
          {contentMap[value]}
        </div>
      </div>
    </>
  )
}
