'use client'
import { useCallback, useEffect, useState } from 'react'
import { BiArrowToTop } from 'react-icons/bi'
import { animateScroll as scroll } from 'react-scroll'

const BackToTop = () => {
  const [show, setShow] = useState(false)

  const handleScroll = useCallback(() => {
    setShow(window.scrollY > 600)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [handleScroll])

  const scrollToTop = useCallback(() => {
    scroll.scrollToTop()
  }, [])

  if (!show) return null

  return (
    <button
      onClick={scrollToTop}
      className='bg-blue-700 w-12 h-12 hover:bg-blue-800 text-white rounded-full fixed right-5 bottom-24 cursor-pointer flex justify-center items-center transition-all'
    >
      <BiArrowToTop className='w-6 h-6' />
    </button>
  )
}

export default BackToTop
