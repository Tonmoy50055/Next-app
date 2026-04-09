'use client'

import SearchBoxBody from '../SearchBox/SearchBoxBody'
import SearchBoxHeading from '../SearchBox/SearchBoxHeading'
import { useState } from 'react'
import { PackageType } from '../dashboard/package/type'

export default function TopBanner() {
  const [btnCategory, setBtnCategory] = useState<PackageType>('INTERNATIONAL')

  return (
    <div className='relative pb-0'>
      <div className='relative w-full h-[40vh] sm:h-[65vh] 2xl:h-[60vh] overflow-hidden'>
        <video
          autoPlay
          muted
          loop
          playsInline
          className='absolute top-0 left-0 w-full h-full object-cover'
        >
          <source src='https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/video/hero.mp4' type='video/mp4' />
        </video>

        <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.15)_0%,rgba(0,0,0,0.40)_70%,rgba(0,0,0,0.50)_100%)]" />

        <div className="absolute inset-0 z-50 flex items-center justify-center">
          <div className="container max-w-screen-lg mx-auto horizantalPadding text-center">
            <div className="mb-8 text-white drop-shadow-lg">
              <h1 className="text-3xl font-murecho font-bold tracking-tight">
                Welcome to Gen Z Travels
              </h1>
              <p className="mt-3 text-base font-murecho text-gray-100">
                Discover unforgettable journeys — Umrah, Hajj and International packages.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className='w-full z-50 -mt-16 container max-w-screen-lg mx-auto horizantalPadding flex flex-col-reverse justify-center lg:justify-start 2xl:justify-center'>
        <SearchBoxBody btnCategory={btnCategory} />
        <SearchBoxHeading props={{ btnCategory, setBtnCategory }} />
      </div>
    </div>
  )
}