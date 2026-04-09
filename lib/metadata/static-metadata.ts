// lib/metadata/staticPages.ts
export const staticPageMetadata: Record<string, any> = {
  '/packages': {
    title: 'All Travel Packages | GenZ Travels',
    description:
      'Browse all our travel packages and find your perfect adventure.',
    keywords: 'travel packages, tours, vacations, trips',
  },
  '/visa-guide': {
    title: 'Visa Guide | GenZ Travels',
    description:
      'Complete visa guides for all destinations offered by GenZ Travels.',
    keywords: 'visa guide, travel visa, passport, GenZ Travels',
    openGraph: {
      title: 'Transit and Airport Transit Visa | GenZ Travels',
      description:
        'Learn everything about transit visas, transit zones, and when a visa is required for connecting flights during international travel.',
      url: 'https://genztravels.net/transit-visa',
      images: [
        {
          url: 'http://genztravels.net/_next/image?url=https%3A%2F%2Futech-innovation-01.s3.ap-southeast-1.amazonaws.com%2Fgenztravels%2FtourPackages%2FRomanticParisGetaway.jpeg&w=48&q=75',
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Transit and Airport Transit Visa | GenZ Travels',
      description:
        'Learn everything about transit visas, transit zones, and when a visa is required for connecting flights during international travel.',
      image:
        'http://genztravels.net/_next/image?url=https%3A%2F%2Futech-innovation-01.s3.ap-southeast-1.amazonaws.com%2Fgenztravels%2FtourPackages%2FRomanticParisGetaway.jpeg&w=48&q=75',
    },
  },

  '/visa-transit': {
    title: 'Transit and Airport Transit Visa | GenZ Travels',
    description:
      'Your complete guide to understanding transit visas, transit zones, and international travel requirements for connecting flights.',
    keywords:
      'transit visa, airport transit visa, connecting flight, transit zone, international travel, visa guide, GenZ Travels',
    openGraph: {
      title: 'Transit and Airport Transit Visa | GenZ Travels',
      description:
        'Learn everything about transit visas, transit zones, and when a visa is required for connecting flights during international travel.',
      url: 'https://genztravels.net/transit-visa',
      images: [
        {
          url: 'http://genztravels.net/_next/image?url=https%3A%2F%2Futech-innovation-01.s3.ap-southeast-1.amazonaws.com%2Fgenztravels%2FtourPackages%2FRomanticParisGetaway.jpeg&w=48&q=75',
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Transit and Airport Transit Visa | GenZ Travels',
      description:
        'Learn everything about transit visas, transit zones, and when a visa is required for connecting flights during international travel.',
      image:
        'http://genztravels.net/_next/image?url=https%3A%2F%2Futech-innovation-01.s3.ap-southeast-1.amazonaws.com%2Fgenztravels%2FtourPackages%2FRomanticParisGetaway.jpeg&w=48&q=75',
    },
  },
  '/contact': {
    title: 'Contact Us | GenZ Travels',
    description: 'Get in touch with GenZ Travels for bookings or inquiries.',
    keywords: 'contact, GenZ Travels, travel agency, support',
  },
}
