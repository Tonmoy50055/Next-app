'use client'
import React, { JSX, useEffect, useRef, useState } from 'react'
import { AiOutlineLeft, AiOutlineRight } from 'react-icons/ai'
import { BiHome } from 'react-icons/bi'
import { FaKaaba } from 'react-icons/fa'
import { MdFlightTakeoff, MdMosque } from 'react-icons/md'
import { PackageType } from '../dashboard/package/type'
type SearchBoxHeadingProps = {
  setBtnCategory: React.Dispatch<React.SetStateAction<PackageType>>
  btnCategory: PackageType
}
const SearchBoxHeading = ({ props }: { props: SearchBoxHeadingProps }) => {
  const { btnCategory, setBtnCategory } = props
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const scrollRef = useRef<HTMLDivElement>(null)

  const options: { label: string; icon: JSX.Element; value: PackageType }[] = [
    {
      label: 'International',
      icon: <MdFlightTakeoff />,
      value: 'INTERNATIONAL',
    },
    { label: 'Domestic', icon: <BiHome />, value: 'DOMESTIC' },
    { label: 'Umrah', icon: <FaKaaba />, value: 'UMRAH' },
    { label: 'Hajj', icon: <MdMosque />, value: 'HAJJ' },
  ]

  // Update scroll button visibility
  const updateScroll = () => {
    if (!scrollRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
    setCanScrollLeft(scrollLeft > 0)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth)
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 120
      scrollRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  useEffect(() => {
    updateScroll()
    if (!scrollRef.current) return
    const ref = scrollRef.current
    ref.addEventListener('scroll', updateScroll)
    window.addEventListener('resize', updateScroll)
    return () => {
      ref.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  return (
    <div className='w-full bg-white border-b mt-2 rounded-t-xl border-gray-200/90 z-50 relative'>
      {/* Left Arrow */}
      {canScrollLeft && (
        <button
          onClick={() => scroll('left')}
          className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md'
        >
          <AiOutlineLeft size={20} />
        </button>
      )}

      <div
        ref={scrollRef}
        className='flex items-center md:justify-center overflow-x-auto flex-nowrap scrollbar-hide px-4 md:px-12'
      >
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => setBtnCategory(option.value)}
            className={`relative font-murecho cursor-pointer shrink-0 flex items-center px-6 py-4 space-x-2 transition-all duration-300
              ${btnCategory === option.value ? 'text-secondary' : 'text-slate-500 hover:text-secondary'}`}
          >
            <span
              className={`absolute bottom-0 left-0 w-full h-0.5 bg-secondary transition-all duration-500 ${
                btnCategory === option.value ? 'scale-x-100' : 'scale-x-0'
              } origin-left`}
            />
            <span className='text-lg'>{option.icon}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>

      {/* Right Arrow */}
      {canScrollRight && (
        <button
          onClick={() => scroll('right')}
          className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow-md'
        >
          <AiOutlineRight size={20} />
        </button>
      )}
    </div>
  )
}

export default SearchBoxHeading
