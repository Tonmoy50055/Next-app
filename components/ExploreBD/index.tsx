import Image from 'next/image'

export default function ExploreBDx() {
  const BdTravelSpot = [
    {
      spotName: "Cox's Bazar",
      img: 'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/explorebd/coxBazar-min.jpg',
      hotel: 150,
    },
    {
      spotName: 'Sundarbans',
      img: 'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/explorebd/sundarban-min.jpg',
      hotel: 25,
    },
    {
      spotName: 'Srimangal',
      img: 'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/explorebd/srimangal-min.jpg',
      hotel: 40,
    },
    {
      spotName: 'Bandarban',
      img: 'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/explorebd/bandarban-min.jpg',
      hotel: 30,
    },
  ]

  return (
    <div className='bg-white topBottomPadding'>
      <div className='container max-w-screen-xl mx-auto pb-10 horizantalPadding'>
        <div>
          <h1 className='text-lg text-black md:text-3xl lg:text-4xl font-bold'>
            Explore Bangladesh
          </h1>
          <p className='mt-3 text-gray-500 w-full lg:w-1/2'>
            Prepare to experience Bangladesh's rich culture and explore the
            majestic beauties of Cox’s Bazar, Sylhet, Bandarban, Sajek Valley,
            Rangamati etc. Plan your trip now!
          </p>
        </div>
        <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center justify-center'>
          {BdTravelSpot.map((spot) => (
            <div
              key={spot.spotName}
              className='relative h-[300px] w-full overflow-hidden rounded-xl group'
            >
              <Image
                width={400}
                height={300}
                src={spot.img}
                className='absolute inset-0 h-full w-full object-cover transition-transform! duration-500! group-hover:scale-110'
                alt={spot.spotName}
              />
              <div className='absolute pb-5 pl-3 text-white h-full inset-0 flex flex-col justify-end'>
                <h1 className='text-lg'>{spot.spotName}</h1>
                <p className='text-xs'>{spot.hotel} Hotels Available</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
