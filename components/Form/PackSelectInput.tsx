'use client'

import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { TravelPackage } from '../dashboard/package/type'

interface PackSelectInputProps {
  options: TravelPackage[]
  placeholder?: string
  handleChange: (value: TravelPackage) => void
}

const PackSelectInput: React.FC<PackSelectInputProps> = ({
  options,
  placeholder = 'Discover the World Your Way',
  handleChange,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selected, setSelected] = useState<TravelPackage | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (option: TravelPackage) => {
    setSelected(option)
    handleChange(option)
    setIsOpen(false)
  }


  return (
    <div ref={containerRef} className='w-full relative'>
      {/* Input / Trigger */}
      <div
        className={`w-full h-14 md:h-16 flex items-center justify-between px-4 border ${selected ? 'border-prime' : 'border-gray-200'} hover:border-prime rounded-xl cursor-pointer transition-colors! duration-200!`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {selected ? (
          <div className='flex items-center space-x-4'>
            {/* Image with a subtle ring on hover */}
            <div className='relative size-10 shrink-0'>
              <Image
                src={selected.attachments[0]}
                fill
                className='rounded-full object-cover ring-2 ring-transparent group-hover:ring-secondary/20 transition-all! duration-300! ease-out'
                alt={selected.title}
              />
            </div>

            {/* Title and Subtitle */}
            <div className='flex flex-col'>
              <span className='text-slate-800 font-murecho font-bold text-sm group-hover:text-secondary transition-colors'>
                {selected.title}
              </span>
            </div>
          </div>
        ) : (
          <span className='text-xs sm:text-base text-gray-400'>{placeholder}</span>
        )}

        <svg
          className={`w-5 h-5 text-gray-500 transform! transition-transform! duration-200! ${isOpen ? 'rotate-180' : 'rotate-0'
            }`}
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M19 9l-7 7-7-7'
          />
        </svg>
      </div>

      {/* Dropdown */}
      {isOpen && (
        <div className='absolute z-50 w-full mt-0.5 max-h-64 overflow-y-auto bg-white/90 backdrop-blur-md border border-slate-100 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.15)] custom-scrollbar'>
          {options.length === 0 ? (
            <div className='p-8 text-center'>
              <p className='text-slate-400 font-medium italic'>
                No adventures found yet!
              </p>
            </div>
          ) : (
            <div className='p-2'>
              {options.map((option: TravelPackage) => (
                <div
                  key={option.id}
                  className='group flex items-center justify-between p-2 rounded-xl hover:bg-secondary/5 cursor-pointer transition-all! duration-200! ease-out'
                  onClick={() => handleSelect(option)}
                >
                  <div className='flex items-center space-x-4'>
                    {/* Image with a subtle ring on hover */}
                    <div className='relative size-10 shrink-0'>
                      <Image
                        src={option.attachments[0]}
                        fill
                        className='rounded-full object-cover ring-2 ring-transparent group-hover:ring-secondary/20 transition-all! duration-300!'
                        alt={option.title}
                      />
                    </div>

                    {/* Title and Subtitle */}
                    <div className='flex flex-col'>
                      <span className='text-slate-800 font-murecho font-bold text-sm group-hover:text-secondary transition-colors'>
                        {option.title}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default PackSelectInput
