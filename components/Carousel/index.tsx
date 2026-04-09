import { Carousel } from 'antd'
import Image from 'next/image'
import React from 'react'

const contentStyle: React.CSSProperties = {
  width: '100%',
  height: '400px',
  lineHeight: '160px',
  textAlign: 'center',
  // background: "green",
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  margin: '0 auto',
}

const CarouselSection: React.FC = () => (
  <div className='container max-w-screen-xl mx-auto topBottomPadding horizantalPadding'>
    <Carousel autoplay arrows>
      <div className='relative'>
        <Image
          width={1920}
          height={1080}
          src={
            'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/carousel/01.png'
          }
          className='object-cover h-full w-full'
          style={contentStyle}
          alt='cheap deals'
        />

        {/* Gradient overlay on top of the image */}
        <div className='absolute inset-0 bg-linear-to-t from-black/70 via-black/40 to-transparent'></div>

        <div className='absolute inset-0 h-full w-full flex items-center justify-center text-white px-7'>
          <div className='space-y-4'>
            <p className='text-lg font-medium tracking-widest text-white/80'>
              Exclusive
            </p>
            <h1 className='text-6xl lg:text-8xl font-extrabold uppercase text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-scondary to-prime drop-shadow-2xl'>
              Cheap Deals
            </h1>
            <p className='mt-3 text-xl lg:text-2xl tracking-wide text-white/80 text-end'>
              on flight bookings
            </p>
          </div>
        </div>
      </div>

      <div>
        <Image
          width={1920}
          height={1080}
          src={
            'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/carousel/02.png'
          }
          className='object-cover object-top opacity-90'
          style={contentStyle}
          alt='explore'
        />
      </div>
      <div>
        <Image
          width={1920}
          height={1080}
          src={
            'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/carousel/03.png'
          }
          className='object-cover object-center'
          style={contentStyle}
          alt='create memories'
        />
      </div>
    </Carousel>
  </div>
)
export default CarouselSection
