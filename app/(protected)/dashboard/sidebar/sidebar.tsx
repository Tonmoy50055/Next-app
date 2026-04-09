'use client'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Button, ConfigProvider, Menu, Tag, theme } from 'antd'
import { useState } from 'react'
import { SIDEBAR_CONFIG } from './sidebar.config'
import { SIDEBAR_ROUTES } from './sidebar-paths'
import { useRouter } from 'next/navigation'
import { useAuthStore, UserRole } from '@/zustand/useAuthStore'

const Sidebar = ({ role = 'ADMIN' }: { role: UserRole }) => {
  const router = useRouter()
  const user = useAuthStore((state) => state.user)
  const [collapsed, setCollapsed] = useState(false)
  const [selectedKey, setSelectedKey] = useState<string>('')
  const config = SIDEBAR_CONFIG[role] ?? SIDEBAR_CONFIG.traveler

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: config.theme.primary,
          colorBgContainer: 'transparent',
          borderRadius: 12,
        },
        components: {
          Menu: {
            itemBg: 'transparent',
            itemSelectedBg: config.theme.selectedBg,
            itemHoverBg: config.theme.hoverBg,
            popupBg: 'transparent',
          },
        },
      }}
    >
      <aside
        className='flex flex-col max-h-screen mt-16 border-r transition-all duration-300'
        style={{
          width: collapsed ? 80 : 280,
          background: config.theme.background,
          borderColor: config.theme.border,
        }}
      >
        {/* HEADER */}
        <div className='flex items-center justify-between h-20 px-6 border-b border-white/5'>
          {!collapsed && (
            <div className='flex items-center gap-3'>
              {config.branding.logo}
              <span className='text-xs font-black tracking-widest text-white uppercase'>
                {config.branding.label}
              </span>
            </div>
          )}
          <Button
            type='text'
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className='text-white hover:text-white'
          />
        </div>

        {/* MENU */}
        <div className='flex-1 px-3 pt-4 overflow-y-auto'>
          <Menu
            mode='inline'
            inlineCollapsed={collapsed}
            items={config.menu}
            className='bg-transparent border-0 text-white!'
            style={{ background: 'transparent' }}
            defaultOpenKeys={
              config.menu
                ? (config.menu
                  .filter(
                    (item): item is { key: string; children: [] } =>
                      !!item?.key,
                  )
                  .map((item) => item?.key) as string[])
                : []
            }
            selectedKeys={[selectedKey]}
            onClick={({ key }) => {
              setSelectedKey(key)

              const path = SIDEBAR_ROUTES[key]
              if (path) {
                router.push(`/dashboard/${path}`)
              }
            }}
          />
        </div>

        <div
          className='p-4 border-t border-white/5'
          style={{ backgroundColor: config.theme.footerBg }}
        >
          <div
            className={`flex items-center ${collapsed ? 'justify-center' : ''}`}
          >
            <Avatar
              size={collapsed ? 36 : 42}
              icon={<UserOutlined />}
            />
            {!collapsed && (
              <div className='ml-3'>
                <p className='text-xs font-bold uppercase text-white mb-1'>{user?.username}</p>
                <Tag
                  className='text-[9px] border-none'
                >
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
