import ThemeProvider from '@/context/Theme'
import { RTKProviders } from '@/providers/rtk_providers'
import { Playfair_Display, Inter, Satisfy } from 'next/font/google'
import './globals.css'
import Topbar from '@/components/TopBar'
import Navbar from '@/components/Navbar'
import AppFooter from '@/components/Footer'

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${playfairDisplay.variable} ${inter.variable} ${satisfyCursive.variable} bg-background text-black antialiased`}
      >
        <RTKProviders>
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            <Topbar />
            <Navbar />
            <div>{children}</div>
            <AppFooter />
          </ThemeProvider>
        </RTKProviders>
      </body>
    </html>
  )
}
