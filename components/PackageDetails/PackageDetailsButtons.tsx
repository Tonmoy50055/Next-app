import clsx from 'clsx'
import React from 'react'
import { CiCalendar, CiLocationOn, CiStar, CiViewList } from 'react-icons/ci'

export type ValueType = 'Information' | 'Tour Plan' | 'Reviews' | 'Location'

interface PackageDetailsButtonsProps {
  value: ValueType
  setValue: (value: ValueType) => void
}

const PackageDetailsButtons: React.FC<PackageDetailsButtonsProps> = ({
  value,
  setValue,
}) => {
  const options = [
    {
      label: 'Information',
      value: 'Information',
      icon: <CiViewList className='md:w-5 md:h-5' />,
    },
    {
      label: 'Tour Plan',
      value: 'Tour Plan',
      icon: <CiCalendar className='md:w-5 md:h-5' />,
    },
    {
      label: 'Reviews',
      value: 'Reviews',
      icon: <CiStar className='md:w-5 md:h-5' />,
    },
    {
      label: 'Location',
      value: 'Location',
      icon: <CiLocationOn className='md:w-5 md:h-5' />,
    },
  ]

  const handleButtonClick = (selectedValue: any) => {
    setValue(selectedValue)
  }

  return (
    <div className='max-w-screen-xl mx-auto mt-12 flex justify-center horizantalPaddingFromMd'>
      <div className=' w-full flex items-center justify-evenly md:space-x-3 lg:space-x-0 bg-gray-100 drop-shadow-xl '>
        {options.map(({ label, value: optionValue, icon }) => (
          <button
            key={optionValue}
            className={clsx(
              'flex-1 py-5 2xl:py-7 md:px-5 text-center transition-all duration-300 ease-in-out text-[10px] md:text-sm lg:text-base font-medium uppercase',
              optionValue === value
                ? 'bg-secondary text-white'
                : 'text-black bg-transparent hover:bg-gray-200'
            )}
            onClick={() => handleButtonClick(optionValue)}
          >
            <div className='flex items-center justify-center space-x-0.5 sm:space-x-1 md:space-x-2'>
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default PackageDetailsButtons
