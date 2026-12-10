import { Typography } from 'antd'
import { PageBreadcrumb } from '../../components'
import { RoutePath } from '../../constants'

const { Title } = Typography

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.DASHBOARD,
    label: 'Dashboard',
  },
]

export function Dashboard() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <Title level={2}>Dashboard</Title>
    </div>
  )
}

export default Dashboard
