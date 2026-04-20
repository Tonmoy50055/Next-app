import {
  CompassOutlined,
  GlobalOutlined,
  HeartOutlined,
  SettingOutlined,
  TeamOutlined,
  BarChartOutlined,
} from '@ant-design/icons'
import { Zap, ShieldAlert, Briefcase, User } from 'lucide-react'
import { RoleSidebarConfig } from './sidebar.types'
import { AiOutlineEdit, AiOutlinePlus } from 'react-icons/ai'

export const SIDEBAR_CONFIG: Record<string, RoleSidebarConfig> = {
  ADMIN: {
    theme: {
      primary: '#ffffff',
      background: '#4A2C2A',
      selectedBg: 'rgba(79,70,229,0.18)',
      hoverBg: 'rgba(255,255,255,0.06)',
      border: 'rgba(79,70,229,0.25)',
      footerBg: 'rgba(255,255,255,0.04)',
    },
    branding: {
      label: 'ADMIN PANEL',
      logo: <ShieldAlert size={22} className='text-indigo-400' />,
    },
    menu: [
      {
        key: 'Tour Packages',
        label: 'Tour Packages',
        children: [
          {
            key: 'add-package',
            label: 'Add Packages',
            icon: <AiOutlinePlus />,
          },
          {
            key: 'edit-package',
            label: 'Edit Packages',
            icon: <AiOutlineEdit />,
          },
        ],
      },
      {
        key: 'Add Country',
        label: 'Country',
        children: [
          {
            key: 'add-country',
            label: 'Add Country',
            icon: <AiOutlinePlus />,
          }
        ],
      },
      // { type: 'divider' },
      // { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
    ],
  },

  // agent: {
  //   theme: {
  //     primary: '#0ea5e9', // Sky blue
  //     background: '#1882ff', // blue
  //     selectedBg: 'rgba(14,165,233,0.18)',
  //     hoverBg: 'rgba(255,255,255,0.06)',
  //     border: 'rgba(14,165,233,0.25)',
  //     footerBg: 'rgba(255,255,255,0.04)',
  //   },
  //   branding: {
  //     label: 'AGENT PANEL',
  //     logo: <Briefcase size={22} className='text-sky-400' />,
  //   },
  //   menu: [
  //     { key: 'leads', icon: <TeamOutlined />, label: 'Leads' },
  //     { key: 'packages', icon: <CompassOutlined />, label: 'Packages' },
  //     { key: 'bookings', icon: <GlobalOutlined />, label: 'Bookings' },
  //     { type: 'divider' },
  //     { key: 'settings', icon: <SettingOutlined />, label: 'Settings' },
  //   ],
  // },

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
