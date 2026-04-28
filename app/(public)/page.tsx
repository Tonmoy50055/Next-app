import BackToTop from '@/components/BackToTop'
import Category from '@/components/Category'
import FeatureSection from '@/components/FeatureSection'
import Hero from '@/components/Hero'
import NewArraivals from '@/components/NewArraivals'
import WhatsAppChat from '@/components/WhatsAppWidget'
import AppFooter from '@/components/Footer'
// import { generateHomeMetadata } from '@/lib/metadata/home'

// export const metadata = generateHomeMetadata()

export default function Home() {
  return (
    <div>
      <Hero />
      <Category />
      <FeatureSection />
      <NewArraivals />
      <AppFooter/>
      {/* <WhatsAppChat />
      <BackToTop /> */}
    </div>
  )
}
