import { type ReactNode, useState } from 'react'
import { Layout, Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { MenuKey, RoutePath } from '../../constants'

const { Header, Sider, Content } = Layout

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

// Note: [convention] 應該放在components.tsx
const RootLayout = styled(Layout)`
  min-height: 100vh;
`

const StyledHeader = styled(Header)`
  padding: 0 24px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
`

const StyledContent = styled(Content)`
  padding: 24px;
  background: #ffffff;
`

const getSelectedMenuKey = (pathname: string): MenuKey => {
  if (pathname.startsWith(RoutePath.DASHBOARD)) {
    return MenuKey.DASHBOARD
  }
  return MenuKey.EDGES
}

export function AppLayout({ children }: AppLayoutProps) {
  // Note: [convention] boolean state 的命名常常會用 isCollapsed
  const [collapsed, setCollapsed] = useState(false)
  const { pathname } = useLocation()
  const selectedKey = getSelectedMenuKey(pathname)

  return (
    <RootLayout>
      <StyledHeader>RUCKUS</StyledHeader>
      <Layout>
        <Sider
          collapsible
          collapsed={collapsed}
          onCollapse={(nextCollapsed) => setCollapsed(nextCollapsed)}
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
