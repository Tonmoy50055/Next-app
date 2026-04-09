// lib/jsonld/package.ts
export const generatePackageJSONLD = (pkg: {
  _id: string
  title: string
  price: number
  currency: string
  duration: string
  destination: string
  updatedAt: string
}) => {
  const pkgUrl = `https://genztravels.net/offer-package/${pkg._id}`

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: pkg.title,
    url: pkgUrl,
    touristType: 'Young Travelers',
    touristDestination: { '@type': 'Place', name: pkg.destination },
    offers: {
      '@type': 'Offer',
      price: pkg.price,
      priceCurrency: pkg.currency,
      availability: 'https://schema.org/InStock',
      url: pkgUrl,
      validFrom: new Date(pkg.updatedAt || Date.now()).toISOString(),
    },
    touristActivity: 'Sightseeing',
    duration: pkg.duration,
  }
}
