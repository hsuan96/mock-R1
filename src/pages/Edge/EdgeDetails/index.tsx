import { Typography } from 'antd'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'

const { Title } = Typography

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edge',
    path: RoutePath.EDGES,
  },
  {
    key: RoutePath.EDGE_DETAILS,
    label: 'Edge Details',
  },
]

export function EdgeDetailsPage() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <Title level={2}>Edge Details</Title>
    </div>
  )
}

export default EdgeDetailsPage
