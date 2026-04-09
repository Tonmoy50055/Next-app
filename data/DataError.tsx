'use client'

import { Home, RefreshCcw } from 'lucide-react'
import Link from 'next/link'

interface ErrorProps {
  message?: {
    details?: string
    status?: string | number
  }
  fullScreen?: boolean
}

const DataError = ({ message, fullScreen }: ErrorProps) => {
  return (
    <div className={`flex items-center justify-center ${fullScreen? "h-[70vh]" :"min-h-100"} w-full p-6`}>
      <div className='relative w-full max-w-md text-center'>
        {/* 1. Background Decorative Elements */}
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-prime/10 rounded-full blur-3xl -z-10 animate-pulse' />

        {/* 3. Text Content */}
        <h3 className='text-3xl md:text-4xl font-bold text-secondary font-murecho tracking-tight'>
          Oops! Data <span className='text-prime'>Lost at Sea</span>
        </h3>

        <p className='mt-4 text-gray-black max-w-xs mx-auto leading-relaxed'>
          {message?.details ||
            'We couldn’t retrieve the information you’re looking for. It might be a temporary glitch or a broken link.'}
        </p>

        {message?.status && (
          <div className='mt-4 inline-block px-3 py-1 rounded-full bg-gray-100 border border-gray-200'>
            <span className='text-xs font-mono text-gray-500 uppercase tracking-widest'>
              Code: {message?.status}
            </span>
          </div>
        )}

        {/* 4. Action Buttons */}
        <div className='mt-10 flex flex-col sm:flex-row items-center justify-center gap-4'>
          <button
            onClick={() => window.location.reload()}
            className='group flex items-center gap-2 px-8 py-3 bg-secondary text-white font-bold rounded-xl shadow-lg hover:shadow-secondary/30 transition-all active:scale-95'
          >
            <RefreshCcw
              size={18}
              className='group-hover:rotate-180 transition-transform duration-500'
            />
            Try Again
          </button>

          <Link
            href='/'
            className='flex items-center gap-2 px-8 py-3 bg-white text-secondary border-2 border-secondary/10 font-bold rounded-xl hover:bg-gray-50 transition-all'
          >
            <Home size={18} />
            Back Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default DataError
