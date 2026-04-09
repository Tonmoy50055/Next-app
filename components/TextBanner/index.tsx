import Image from "next/image";

export default function TextBanner() {
  return (
    <div className='bg-secondary'>
      <div className='flex flex-col md:flex-row items-center justify-between h-auto container max-w-screen-xl horizantalPadding mx-auto text-white'>
        <div className='py-10 md:py-0'>
          <h1 className='text-base sm:text-lg md:text-3xl lg:text-4xl font-bold uppercase'>
            Travel Boldly, Travel GenZ
          </h1>
          <p className='mt-5 text-gray-300 lg:w-1/2'>
            Book and manage your flights effortlessly. Unlock exclusive deals
            for your next journey. Access a world of digital content anytime.
            Experience smooth and seamless travel with GenZ Travels.
          </p>
        </div>
        <div className='w-auto md:h-80'>
          <Image
            width={400}
            height={320}
            src={
              'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/textbanner/bg-min.png'
            }
            className='w-auto h-full py-3'
            alt='travel_Bg'
          />
        </div>
      </div>
    </div>
  )
}
