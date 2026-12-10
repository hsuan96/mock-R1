import { type ReactNode, useState } from 'react'
import { Layout, Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import { MenuKey, RoutePath } from '../../constants'
import { RootLayout, StyledContent, StyledHeader } from './components'

const { Sider } = Layout

interface AppLayoutProps {
  children: ReactNode
}

interface NavMenuItem {
  key: MenuKey
  label: string
  path: RoutePath
}

const NAV_ITEMS: NavMenuItem[] = [
  {
    key: MenuKey.DASHBOARD,
    label: 'Dashboard',
    path: RoutePath.DASHBOARD,
  },
  {
    key: MenuKey.EDGES,
    label: 'RUCKUS Edge',
    path: RoutePath.EDGES,
  },
]

const getSelectedMenuKey = (pathname: string): MenuKey => {
  if (pathname.startsWith(RoutePath.DASHBOARD)) {
    return MenuKey.DASHBOARD
  }
  return MenuKey.EDGES
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { pathname } = useLocation()
  const selectedKey = getSelectedMenuKey(pathname)

  return (
    <RootLayout>
      <StyledHeader>RUCKUS</StyledHeader>
      <Layout>
        <Sider
          collapsible
          collapsed={isCollapsed}
          onCollapse={(nextCollapsed) => setIsCollapsed(nextCollapsed)}
        >
          <Menu theme="dark" mode="inline" selectedKeys={[selectedKey]}>
            {NAV_ITEMS.map((item) => (
              <Menu.Item key={item.key}>
                <Link to={item.path}>{item.label}</Link>
              </Menu.Item>
            ))}
          </Menu>
        </Sider>
        <Layout>
          <StyledContent>{children}</StyledContent>
        </Layout>
      </Layout>
    </RootLayout>
  )
}

export default AppLayout
