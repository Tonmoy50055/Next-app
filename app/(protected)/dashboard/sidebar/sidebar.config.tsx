import { RoleSidebarConfig } from './sidebar.types'
import { GiClothes } from "react-icons/gi"
import { MdOutlineInventory2 } from 'react-icons/md'
import { BiCategory } from "react-icons/bi"
import { TbCategory2 } from "react-icons/tb"
import {  Briefcase} from 'lucide-react'
import {
  CompassOutlined,
  GlobalOutlined,
  HeartOutlined,
  SettingOutlined,
  TeamOutlined,
  BarChartOutlined,
} from '@ant-design/icons'
export const SIDEBAR_CONFIG: Record<string, RoleSidebarConfig> = {
  ADMIN: {
    theme: {
      primary: '#ffffff',
      background: '#E75480',
      selectedBg: '#C73A66',
      hoverBg: 'rgba(255,255,255,0.06)',
      border: '#ffffff',
      footerBg: 'rgba(255,255,255,0.04)',
    },
    branding: {
      label: 'Admin Panel',
      logo: <GiClothes size={30} className='text-gray-300' />,
    },
    menu: [
      {
        key: 'products',
        label: 'Products',
        icon: <MdOutlineInventory2 className="text-lg! opacity-80" />,
      },
      {
        key: 'categories',
        label: 'Categories',
        icon: <BiCategory className="text-lg! opacity-80" />,
      },
      {
        key: 'specialCategories',
        label: 'Special Categories',
        icon: <TbCategory2 className="text-lg! opacity-80" />,
      },
      // { type: 'divider' },
    ],
  },

  agent: {
    // theme: {
    //   primary: '#0ea5e9', // Sky blue
    //   background: '#1882ff', // blue
    //   selectedBg: 'rgba(14,165,233,0.18)',
    //   hoverBg: 'rgba(255,255,255,0.06)',
    //   border: 'rgba(14,165,233,0.25)',
    //   footerBg: 'rgba(255,255,255,0.04)',
    // },
    theme: {
      primary: '#ffffff',
      background: '#E75480',
      selectedBg: '#C73A66',
      hoverBg: 'rgba(255,255,255,0.06)',
      border: '#ffffff',
      footerBg: 'rgba(255,255,255,0.04)',
    },

    branding: {
      label: 'AGENT PANEL',
      logo: <Briefcase size={22} className='text-gray-400' />,
    },
    menu: [
      { key:"orders", icon:<TeamOutlined/>, label:"Orders",
        children: [
          { key: 'pending', icon: <TeamOutlined />, label: 'Pending orders' },
          { key: 'confirm', icon: <CompassOutlined />, label: 'Confirm orders' },
          { key: 'deliver', icon: <GlobalOutlined />, label: 'Deliver orders' },
          { key: 'cancel', icon: <GlobalOutlined />, label: 'Canceled orders' },

          // { type: 'divider' },
        ]

       },
         
      { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },

 
    ],
  },

  // traveler: {
  //   theme: {
  //     primary: '#ef4444', // red
  //     background:
  //       'linear-gradient(180deg, #1f1f1f 0%, #b91c1c 60%, #1f1f1f 100%)', // red gradient
  //     selectedBg: 'rgba(239,68,68,0.18)',
  //     hoverBg: 'rgba(255,255,255,0.05)',
  //     border: 'rgba(239,68,68,0.25)',
  //     footerBg: 'rgba(0,0,0,0.4)',
  //   },
  //   branding: {
  //     label: 'TRAVELER',
  //     logo: <Zap size={22} className='text-red-500' />,
  //   },
  //   menu: [
  //     { key: 'discover', icon: <CompassOutlined />, label: 'Discover' },
  //     { key: 'trips', icon: <GlobalOutlined />, label: 'My Trips' },
  //     { key: 'wishlist', icon: <HeartOutlined />, label: 'Wishlist' },
  //     { type: 'divider' },
  //     { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
  //   ],
  // },

  // user: {
  //   theme: {
  //     primary: '#6b7280', // gray
  //     background:
  //       'linear-gradient(180deg, #111827 0%, #374151 60%, #111827 100%)', // gray gradient
  //     selectedBg: 'rgba(107,114,128,0.18)',
  //     hoverBg: 'rgba(255,255,255,0.05)',
  //     border: 'rgba(107,114,128,0.25)',
  //     footerBg: 'rgba(0,0,0,0.3)',
  //   },
  //   branding: {
  //     label: 'USER PANEL',
  //     logo: <User size={22} className='text-gray-400' />,
  //   },
  //   menu: [
  //     { key: 'home', icon: <CompassOutlined />, label: 'Home' },
  //     { key: 'profile', icon: <User />, label: 'Profile' },
  //     { type: 'divider' },
  //     { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
  //   ],
  // },

  // partner: {
  //   theme: {
  //     primary: '#22c55e', // green
  //     background:
  //       'linear-gradient(180deg, #0f172a 0%, #15803d 60%, #0f172a 100%)', // green gradient
  //     selectedBg: 'rgba(34,197,94,0.18)',
  //     hoverBg: 'rgba(255,255,255,0.05)',
  //     border: 'rgba(34,197,94,0.25)',
  //     footerBg: 'rgba(0,0,0,0.3)',
  //   },
  //   branding: {
  //     label: 'PARTNER PANEL',
  //     logo: <Zap size={22} className='text-green-500' />,
  //   },
  //   menu: [
  //     { key: 'dashboard', icon: <BarChartOutlined />, label: 'Dashboard' },
  //     { key: 'clients', icon: <TeamOutlined />, label: 'Clients' },
  //     { key: 'reports', icon: <CompassOutlined />, label: 'Reports' },
  //     { type: 'divider' },
  //     { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
  //   ],
  // },
}
