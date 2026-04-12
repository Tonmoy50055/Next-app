import AppFooter from '@/components/Footer'
import ThemeProvider from '@/context/Theme'
import { RTKProviders } from '@/providers/rtk_providers'
import type { Metadata } from 'next'
import { Playfair_Display, Inter, Satisfy } from 'next/font/google'
import './globals.css'
import { Suspense } from 'react'
import GTMPageView from '@/lib/google-tag-manager/GTMPageViews'
import { LayoutMetadata } from '@/lib/metadata/layout'
import Topbar from '@/components/TopBar'
import Navbar from '@/components/Navbar'

export const playfairDisplay = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

export const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

export const satisfyCursive = Satisfy({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-satisfy-cursive',
  display: 'swap',
})

export const metadata: Metadata = LayoutMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      {/* <head>
        <Script
          id='gtm-script'
          strategy='afterInteractive'
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PBVFDS7C');`,
          }}
        />
      </head> */}
      <body
        className={`${playfairDisplay.variable} ${inter.variable} ${satisfyCursive.variable} bg-background text-black antialiased`}
      >
        {/* <noscript>
          <iframe
            src='https://www.googletagmanager.com/ns.html?id=GTM-PBVFDS7C'
            height='0'
            width='0'
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript> */}
        <RTKProviders>
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            
            <Topbar />
            <Navbar />
            {/* <Suspense fallback={null}>
              <GTMPageView />
            </Suspense> */}
            <div>{children}</div>
            {/* <AppFooter /> */}
          </ThemeProvider>
        </RTKProviders>
      </body>
    </html>
  )
}
