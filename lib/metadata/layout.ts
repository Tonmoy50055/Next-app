import type { Metadata } from 'next'

export const LayoutMetadata: Metadata = {
  title: {
    default: 'GenZ Travels | Explore the World with Confidence',
    template: '%s | GenZ Travels',
  },
  description:
    'GenZ Travels helps you explore destinations, tour packages, and visa guidance with confidence. Discover affordable travel packages and expert support for your next journey.',

  keywords: [
    'GenZ Travels',
    'travel agency',
    'tour packages',
    'visa guide',
    'international travel',
    'holiday packages',
    'travel booking',
    'travel website',
  ],

  authors: [{ name: 'GenZ Travels' }],
  creator: 'GenZ Travels',
  publisher: 'GenZ Travels',

  metadataBase: new URL('https://genztravels.net'),

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'GenZ Travels | Explore the World with Confidence',
    description:
      'Discover amazing destinations, affordable tour packages, and trusted visa guidance with GenZ Travels.',
    url: 'https://genztravels.net',
    siteName: 'GenZ Travels',
    images: [
      {
        url: 'https://genztravels.net/assets/GenZ_Travels_Logo-DGCSGW7Z.png',
        width: 1200,
        height: 630,
        alt: 'GenZ Travels - Travel with Confidence',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'GenZ Travels | Explore the World with Confidence',
    description:
      'Plan your next trip with GenZ Travels. Tour packages, destinations, and visa guidance made easy.',
    images: ['https://genztravels.net/assets/GenZ_Travels_Logo-DGCSGW7Z.png'],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  category: 'travel',
}
