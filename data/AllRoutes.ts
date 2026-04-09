import {
  MdFlightTakeoff,
  MdTravelExplore,
  MdMosque,
  MdOutlineMosque,
  MdOutlineArticle,
  MdConnectingAirports,
} from 'react-icons/md'
import { PiPlugsConnectedFill } from 'react-icons/pi'

import TourDropDown from '@/components/Navbar/TourDropDown'
import VisaDropDown from '../components/Navbar/VisaDropDown'
import AboutUsDropDown from '@/components/Navbar/AboutUsDropDown'
import { FaUsers } from 'react-icons/fa6'

export const AllRoutes = [
  {
    path: '/',
    title: 'Home',
  },
  {
    path: '/air-ticket',
    title: 'Air Ticket',
  },
  {
    path: '/tour',
    title: 'Tour Packages',
    dropDown: TourDropDown,
  },
  {
    path: '/visa-guide',
    title: 'Visa-Guide',
    dropDown: VisaDropDown,
  },
  {
    path: '/about-us',
    title: 'About Us',
    dropDown: AboutUsDropDown,
  },
]

export const MobileRoutes = [
  {
    title: 'Home',
    path: '/',
  },
    {
    path: '/air-ticket',
    title: 'Air Ticket',
  },
  {
    title: 'Tour Packages',
    path: '/tour',
    children: [
      {
        title: 'International Tour',
        description: 'Explore world-class destinations',
        path: '/packages/international',
        icon: MdFlightTakeoff,
      },
      {
        title: 'Domestic Tour',
        description: 'Discover beautiful places in Bangladesh',
        path: '/packages/domestic',
        icon: MdTravelExplore,
      },
      {
        title: 'Umrah Packages',
        description: 'Spiritual journeys for individual & groups',
        path: '/packages/umrah',
        icon: MdMosque,
      },
      {
        title: 'Hajj Packages',
        description: 'Complete guidance for your pilgrimage',
        path: '/packages/hajj',
        icon: MdOutlineMosque,
      },
    ],
  },
  {
    title: 'Visa Guide',
    path: '/visa-guide',
    children: [
      {
        title: 'Visa Guide',
        path: '/visa-guide',
        description: 'Step-by-step visa application process',
        icon: MdOutlineArticle,
      },
      {
        title: 'Transit Visa',
        path: '/visa-transit',
        description: 'For short layovers and connections',
        icon: MdConnectingAirports,
      },
    ],
  },
  {
    title: 'About Us',
    path: '/about-us',
    children: [
      {
        title: 'Company Overview',
        path: '/about-us/company-overview',
        description: 'Learn about our mission, vision',
        icon: MdOutlineArticle,
      },
      {
        title: 'Our Services',
        path: '/about-us/our-services',
        description: 'Explore the travel solutions we offer',
        icon: MdConnectingAirports,
      },
      {
        title: 'Why Choose Us',
        path: '/about-us/why-choose-us',
        description: 'See what sets us apart from others',
        icon: FaUsers,
      },
      {
        title: 'Contact Us',
        path: '/about-us/contact-us',
        description: 'Have questions? Let’s talk',
        icon: PiPlugsConnectedFill,
      },
    ],
  },
]
