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
    key: RoutePath.EDGE_CREATE,
    label: 'Create Edge',
  },
]

export function CreateEdge() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <Title level={2}>Create Edge</Title>
    </div>
  )
}

export default CreateEdge
