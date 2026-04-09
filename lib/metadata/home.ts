// lib/metadata/home.ts
export const generateHomeMetadata = () => ({
  title: 'Gen Z Travels | Explore Amazing Travel Packages',
  description:
    'Gen Z Travels offers exciting travel packages, customized trips, and amazing travel experiences around the world for young travelers.',
  keywords:
    'travel, tours, vacation packages, Gen Z Travels, Europe tours, adventure trips',
  openGraph: {
    title: 'Gen Z Travels | Explore Amazing Travel Packages',
    description:
      'Gen Z Travels offers exciting travel packages, customized trips, and amazing travel experiences around the world for young travelers.',
    url: 'https://genztravels.net',
    images: [
      {
        url: 'https://genztravels.net/assets/GenZ_Travels_Logo-DGCSGW7Z.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gen Z Travels | Explore Amazing Travel Packages',
    description:
      'Gen Z Travels offers exciting travel packages, customized trips, and amazing travel experiences around the world for young travelers.',
    image: 'https://genztravels.net/assets/GenZ_Travels_Logo-DGCSGW7Z.png',
  },
})
