import Sidebar from './sidebar/sidebar'
import { Murecho, Satisfy } from 'next/font/google'
import { RTKProviders } from '@/providers/rtk_providers'
import ThemeProvider from '@/context/Theme'
import Navbar from './Navbar/page'
import '../../(public)/globals.css'
import { cookies } from 'next/headers'
import { verifyToken } from '@/data/verifyToken'

const murechoSans = Murecho({
  variable: '--font-murecho-sans',
  subsets: ['latin'],
})

const satisfyCursive = Satisfy({
  variable: '--font-satisfy-cursive',
  weight: '400',
  subsets: ['latin'],
})

export default async function Layout({ children }: { children: React.ReactNode }) {

  const token = (await cookies()).get('token')?.value
  const decoded: any = token ? verifyToken(token) : null
  const roles = decoded?.roles || []

  const hasRole = roles?.length > 0
  const role = roles.includes("ADMIN")
    ? "admin"
    : roles.includes("AGENT") 
      ? 'agent'
      :null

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
            <div className='w-full min-h-screen'>
              <Navbar />
              <div className='flex w-full h-screen overflow-hidden'>
                {hasRole && <Sidebar role={role} />}
                <div className='flex-1 p-5 mt-16 overflow-y-auto'>
                  {children}
                </div>
              </div>
            </div>
          </ThemeProvider>
        </RTKProviders>
      </body>
    </html>
  )
}
