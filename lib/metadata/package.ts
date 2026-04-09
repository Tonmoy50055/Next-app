import { OfferPackageTypes } from '@/types'

// lib/metadata/package.ts
export const generatePackageMetadata = (pkg: OfferPackageTypes) => {
  const url = `https://genztravels.net/offer-package/${pkg?._id}`
  return {
    title: `${pkg?.title} | GenZ Travels`,
    description:
      pkg?.tourDescription || 'Exciting travel package by GenZ Travels',
    keywords: `travel package, ${pkg?.title}, vacation, GenZ Travels`,
    openGraph: {
      title: `${pkg?.title} | GenZ Travels`,
      description: pkg?.title,
      url: url,
      images: [{ url: pkg?.image, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${pkg?.title} | GenZ Travels`,
      description: pkg?.tourDescription,
      image: pkg?.image,
    },
  }
}
