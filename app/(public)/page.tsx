import BackToTop from '@/components/BackToTop'
import WhatsAppChat from '@/components/WhatsAppWidget'
import { generateHomeMetadata } from '@/lib/metadata/home'

export const metadata = generateHomeMetadata()

export default function Home() {
  return (
    <div>
      <WhatsAppChat />
      <BackToTop />
    </div>
  )
}
