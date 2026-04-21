import React from 'react'
import Sidebar from './sidebar/sidebar'
import { Murecho, Satisfy } from 'next/font/google'
import { RTKProviders } from '@/providers/rtk_providers'
import ThemeProvider from '@/context/Theme'
import Navbar from './Navbar/page'
import '../../(public)/globals.css'
import AdminProtectedRoute from '@/components/AdminProtectedRoute'

const murechoSans = Murecho({
  variable: '--font-murecho-sans',
  subsets: ['latin'],
})

const satisfyCursive = Satisfy({
  variable: '--font-satisfy-cursive',
  weight: '400',
  subsets: ['latin'],
})

export default function Layout({ children }: { children: React.ReactNode }) {

  return (
    <html lang='en' suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${murechoSans.variable} ${satisfyCursive.variable} min-h-screen text-black antialiased`}>
        <RTKProviders>
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            <div className='w-full min-h-screen bg-gray-100'>
              <Navbar />
              <div className='flex w-full h-screen overflow-hidden'>
                <Sidebar role='ADMIN' />
                <div className='flex-1 mt-16 px-10 pt-10 pb-24 overflow-y-auto'>
                  {/* <AdminProtectedRoute> */}
                    {children}
                  {/* </AdminProtectedRoute> */}
                </div>
              </div>
            </div>
          </ThemeProvider>
        </RTKProviders>
      </body>
    </html>
  )
}
