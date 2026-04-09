import { TravelPackage } from '@/components/dashboard/package/type'

export const trackEvent = (event: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event,
      ...params,
    })
  }
}

export const OfferPackageSearch = (offerPackage: TravelPackage) => {
  trackEvent('search_packages', {
    destination: offerPackage.country,
    title: offerPackage.title,
    price: offerPackage.startPrice,
    region: offerPackage?.places,
    traveler_type: 'GenZ',
  })
}
