import { airlines } from '@/data/airlines';
import Image from 'next/image';
import { IoIosArrowForward } from 'react-icons/io';

export default function Airlines() {
  return (
    <div className='bg-gray-100'>
      <div className='topBottomPadding container max-w-[1460px] mx-auto horizantalPadding'>
        <div className='text-center'>
          <h1 className='text-lg md:text-3xl lg:text-4xl font-bold'>
            Find Top Airlines
          </h1>
          <p className='mt-3 text-gray-500 lg:w-1/2 mx-auto'>
            GenZ Travels's user-friendly platform connects you to top airlines
            instantly. Enjoy a comfortable and hassle-free journey on any
            destination and get tickets of top airlines easily.
          </p>
        </div>
        <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center justify-center'>
          {airlines
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((airline) => (
              <div
                key={airline.id}
                className='w-full relative flex justify-between items-center p-4 bg-white hover:bg-secondary hover:text-white hover:shadow-xl transition-all duration-100 rounded-lg group'
                style={{ transition: 'background-color 0.3s ease' }} // Slow background color change
              >
                <div className='flex items-center space-x-3'>
                  <Image
                  width={60}
                  height={60}
                    src={airline.icon}
                    alt={airline.name}
                    className='w-10 h-10 object-contain'
                  />
                  <h1 className='text-base text-secondary group-hover:text-white transition-colors duration-300'>
                    {airline.name}
                  </h1>
                </div>

                {/* First Arrow: Slide to the right and fade out */}
                <IoIosArrowForward className='text-xl text-gray-500 group-hover:text-white transition-transform duration-300 transform group-hover:translate-x-7 group-hover:opacity-0' />

                {/* Second Arrow: Sliding in from the left */}
                <IoIosArrowForward className='absolute right-5 text-xl text-gray-500 group-hover:text-white opacity-0 transition-all duration-700 transform -translate-x-12 group-hover:translate-x-0 group-hover:opacity-100' />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
