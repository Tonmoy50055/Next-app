import { tourPlanType } from '@/types';
import React from 'react';

interface matchedTourPlanProps {
  matchedTourPlan: tourPlanType | null;
}

const TourPlan: React.FC<matchedTourPlanProps> = ({ matchedTourPlan }) => {
  return (
    <div className='max-w-screen-xl mx-auto px-5 sm:px-0 py-14 drop-shadow-xl bg-white'>
      <h1 className='pl-0 md:pl-14 text-3xl md:text-4xl font-bold text-black'>
        Tour Plan
      </h1>
      <div className='mt-10 md:mt-14 pl-5 md:pl-20'>
        {matchedTourPlan?.map((tourplan, index) => (
          <div className='relative' key={tourplan.day}>
            <div
              className={`pl-12 md:px-12 ${
                matchedTourPlan.length === index + 1
                  ? ''
                  : 'border-l-2 border-dashed border-l-secondary'
              } `}
            >
              <h1 className='md:pt-2 mb-5 text-xl md:text-2xl font-bold text-black tracking-wide leading-tight'>
                {tourplan.day}
              </h1>
              <p className='text-sm text-gray-900 font-light mb-4'>
                Donec quam felis, ultricies nec, pellentesque eu, pretium quis,
                sem. Nulla consequat massa quis enim. Donec pede justo,
                fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo,
                rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum
                felis eu pede mollis pretium.
              </p>
              <div className='mt-7 pb-14'>
                <ul className='list-disc list-out text-gray-900 text-sm'>
                  {tourplan?.inclusions.map((inclusion, index) => (
                    <li key={index} className='mb-1'>
                      {inclusion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className='absolute w-8 h-8 md:w-12 md:h-12 flex items-center justify-center bg-secondary! text-xl text-white font-bold top-0 -ml-4 md:-ml-6'>
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TourPlan;
