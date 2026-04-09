import type { MenuProps } from 'antd'
export interface RoleSidebarConfig {
  theme: {
    primary: string
    background: string
    selectedBg: string
    hoverBg: string
    border: string
    footerBg: string
  }
  branding: {
    label: string
    logo: React.ReactNode
  }
  menu: MenuProps['items'] | []
}
