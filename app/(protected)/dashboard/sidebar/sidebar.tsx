'use client'

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Button, ConfigProvider, Menu, Tag, theme } from 'antd'
import { useState, useEffect } from 'react'
import { SIDEBAR_CONFIG } from './sidebar.config'
import { SIDEBAR_ROUTES } from './sidebar-paths'
import { useRouter, usePathname } from 'next/navigation'
import { useAuthStore, UserRole } from '@/zustand/useAuthStore'


const Sidebar = ({ role = 'ADMIN' }: { role: UserRole }) => {
  const router = useRouter()
  const pathname = usePathname()
  const user = useAuthStore((state) => state.user)

  const [collapsed, setCollapsed] = useState(false)
  const config = SIDEBAR_CONFIG[role] ?? SIDEBAR_CONFIG.ADMIN

  useEffect(() => {
    if (window.innerWidth < 768) {
      setCollapsed(true)
    }
  }, [])

  const handleNavigation = (key: string) => {
    const path = SIDEBAR_ROUTES[key]
    if (path) {
      router.push(`/dashboard/${path}`)
    }

    if (window.innerWidth < 768) {
      setCollapsed(true)
    }
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: config.theme.primary,
          colorBgContainer: 'transparent',
        },
        components: {
          Menu: {
            itemBg: 'transparent',
            itemSelectedBg: config.theme.selectedBg,
            itemHoverBg: config.theme.hoverBg,
          },
        },
      }}
    >

      {!collapsed && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-60 md:hidden"
          onClick={() => setCollapsed(true)}
        />
      )}

      <aside
        className={`
           h-full z-70
          flex flex-col
          transition-all! duration-300! ease-in-out!
          ${collapsed ? '-translate-x-full md:translate-x-0 md:w-20' : 'translate-x-0 w-70 md:w-64'}
        `}
        style={{
          background: config.theme.background,
          borderRight: `1px solid ${config.theme.border}`,
        }}
      >

        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10 mt-16">
          {!collapsed && (
            <div className="flex items-center gap-2">
              {config.branding.logo}
              <span className="text-sm font-bold text-gray-300 text-nowrap tracking-wide">
                {config.branding.label}
              </span>
            </div>
          )}

          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined className='text-lg!' /> : <MenuFoldOutlined className='text-lg!' />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-white hover:text-white"
          />
        </div>

        <div className="flex-1 overflow-hidden px-2 py-4">
          <Menu
            mode="inline"
            inlineCollapsed={collapsed}
            items={config.menu}
            className={`bg-transparent border-0 text-white  font-medium ${collapsed ? 'collapsed-menu' : ''
              }`}
            selectedKeys={[
              Object.keys(SIDEBAR_ROUTES).find((key) =>
                pathname.includes(SIDEBAR_ROUTES[key])
              ) || '',
            ]}
            onClick={({ key }) => handleNavigation(key)}
          />
        </div>

        <div className="p-4 border-t border-white/10">
          <div
            className={`flex items-center ${collapsed ? 'justify-center' : 'gap-3'
              }`}
          >
            <Avatar size={collapsed ? 36 : 40} icon={<UserOutlined />} />

            {!collapsed && (
              <div className="leading-tight">
                <p className="text-xs font-semibold text-white">
                  {user?.username}
                </p>
                <Tag className="text-[9px] border-none mt-1">
                  {user?.sub}
                </Tag>
              </div>
            )}
          </div>
        </div>
      </aside>
    </ConfigProvider>
  )
}

export default Sidebar