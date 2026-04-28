'use client'

import Link from 'next/link'
import Image from 'next/image'

import facebook from '../../public/media/social-links/facebook.png'
import instragram from '../../public/media/social-links/instagram.png'
import linkedin from '../../public/media/social-links/linkedin.png'
import tiktok from '../../public/media/social-links/tik-tok.png'
import youtube from '../../public/media/social-links/youtube.png'
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
const footerData = {
  discover: {
    title: 'Explore',
    links: [
      'Homepage',
      'Terms of Service',
      'Careers & Culture',
      'Refund Guidelines',
      'EMI Options',
      'Privacy & Security',
    ],
  },
  contact: {
    title: 'Contact',
    info: ['info.genztravels@gmail.com', '+8801898-777394'],
    socialMedia: [
      { icon: <FaFacebookF size={20} />, link: 'https://www.facebook.com/genztravelsbd' },
      { icon: <FaInstagram size={20} />  , link: 'https://www.instagram.com/genztravels_' },
      {
        icon: <FaLinkedinIn size={20} />,
        link: 'https://www.linkedin.com/in/gen-z-travels-03240a399/',
      },
      { icon: <FaYoutube size={20} />, link: 'https://www.youtube.com/@GenZTravels-skr' },
      { icon: <FaTiktok size={20} />, link: 'https://www.tiktok.com/@genztravels_' },
    ],
  },
  needHelp: {
    title: 'Need Assistance?',
    content:
      "We're here 24/7! Reach out via Messenger or call us anytime for instant support.",
  },
  experienceCenter: {
    title: 'Head Office',
    address:
      'E-10/1-2, (9th Floor, East Side), Paltan China Town , 67/1, 68 New Paltan, Dhaka-1000',
  },
  paymentPartners: {
    title: 'Payment Gateways',
    images: [
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/01.mastercard.png',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/02.visa.png',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/03.american-ex.png',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/04.bkash.png',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/05.nogod.png',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/06.taka-pay.jpg',
      'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/paymentimages/07.upai.png',
    ],
  },
  copyright: {
    logo: 'https://utech-innovation-01.s3.ap-southeast-1.amazonaws.com/genztravels/logo/GenzTravels-white.png',
    text: `© ${new Date().getFullYear()} GenZ Travels. All rights reserved.`,
  },
}

const AppFooter = () => {
  return (
    <footer className='bg-secondary! topPadding text-black px-4 pb-5 lg:px-0 '>
      <div className='container max-w-screen-xl mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
          {/* Explore */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>
              {footerData.discover.title}
            </h4>
            <ul className='grid grid-cols-2 gap-2'>
              {footerData.discover.links.map((item) => (
                <li key={item}>
                  <Link
                    href='/'
                    className='text-gray-00 hover:text-blue-400 transition-colors'
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>
              {footerData.contact.title}
            </h4>

            {footerData.contact.info.map((item) => {
              const isPhone = item.startsWith('+880')
              const isEmail = item.includes('@')

              return (
                <p key={item} className='mb-1'>
                  <a
                    href={
                      isPhone
                        ? 'https://wa.me/+8801898777394'
                        : isEmail
                        ? `mailto:${item}`
                        : '#'
                    }
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-gray-300 hover:text-blue-400 hover:underline'
                  >
                    {item}
                  </a>
                </p>
              )
            })}

            <div className='flex gap-3 mt-3'>
              {footerData.contact.socialMedia.map(({ icon, link }, index) => (
                <Link
                  key={index}
                  href={link}
                  target='_blank'
                  className='hover:scale-110 transition-transform w-11 h-11 py-3 bg-white shadow-sm px-3  rounded-sm  text-black'
                >
                  {/* <Image src={icon} alt='social' className='w-8 h-8' /> */}
               {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Help & Office */}
          <div>
            <h4 className='text-lg font-semibold mb-3'>
              {footerData.needHelp.title}
            </h4>
            <p className='text-sm text-gray-300 mb-6'>
              {footerData.needHelp.content}
            </p>

            <h4 className='text-lg font-semibold mb-3'>
              {footerData.experienceCenter.title}
            </h4>
            <p className='text-sm text-gray-300'>
              {footerData.experienceCenter.address}
            </p>
          </div>

          {/* Payments */}
          <div>
            <h4 className='text-lg font-semibold mb-4'>
              {footerData.paymentPartners.title}
            </h4>
            <div className='flex flex-wrap gap-3'>
              {footerData.paymentPartners.images.map((image, index) => (
                <Image
                  key={index}
                  src={image}
                  width={48}
                  height={48}
                  alt='payment'
                  className='bg-white p-2 rounded-md object-contain'
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className='mt-6 pt-4 border-t border-gray-600 flex flex-col sm:flex-row items-center justify-between'>
          <Image
            src={footerData.copyright.logo}
            width={80}
            height={40}
            alt='GenZ Travels'
            className='mb-2 sm:mb-0'
          />
          <p className='text-gray-300 text-sm text-center sm:text-left'>
            {footerData.copyright.text}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default AppFooter
