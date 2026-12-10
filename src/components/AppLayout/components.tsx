import { Layout } from 'antd'
import styled from 'styled-components'

const { Header, Content } = Layout

export const RootLayout = styled(Layout)`
  min-height: 100vh;
`

export const StyledHeader = styled(Header)`
  padding: 0 24px;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
`

export const StyledContent = styled(Content)`
  padding: 24px;
  background: #ffffff;
`
