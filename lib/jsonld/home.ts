// lib/jsonld/home.ts
export const generateHomeJSONLD = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: 'Gen Z Travels',
    url: 'https://genztravels.net',
    logo: 'https://genztravels.net/assets/GenZ_Travels_Logo-DGCSGW7Z.png',
    description:
      'Gen Z Travels offers exciting travel packages, customized trips, and amazing travel experiences around the world for young travelers.',
    telephone: '+8801898777394',
    email: 'info.genztravels@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        '67/1, E-10/1-2, (9th floor, East Side), Paltan China Town, 68 New Paltan, Dhaka 1000',
      addressLocality: 'New Paltan, Dhaka',
      addressRegion: 'Dhaka',
      postalCode: '1000',
      addressCountry: 'Bangladesh',
    },
    sameAs: [
      'https://www.facebook.com/genztravelsbd',
      'https://www.instagram.com/genztravels_',
      'https://www.linkedin.com/in/gen-z-travels-03240a399/',
      'https://www.youtube.com/@GenZTravels-skr',
      'https://www.tiktok.com/@genztravels_',
    ],
    areaServed: { '@type': 'Country', name: 'Worldwide' },
  }
}
