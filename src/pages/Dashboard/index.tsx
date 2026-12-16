import { Typography } from 'antd'
import styled from 'styled-components'
import { pageTitleStyle } from '../../styles'

const { Title } = Typography

const PageTitle = styled(Title)`
  ${pageTitleStyle}
`

export function Dashboard() {
  return (
    <div>
      <PageTitle level={2}>Dashboard</PageTitle>
    </div>
  )
}

export default Dashboard
