import BackToTop from '@/components/BackToTop'
import Category from '@/components/Category'
import Hero from '@/components/Hero'
import WhatsAppChat from '@/components/WhatsAppWidget'
import { generateHomeMetadata } from '@/lib/metadata/home'

export const metadata = generateHomeMetadata()

export default function Home() {
  return (
    <div>
      <Hero />
      <Category />
      <WhatsAppChat />
      <BackToTop />
    </div>
  )
}
