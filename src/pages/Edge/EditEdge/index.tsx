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
    key: RoutePath.EDGE_UPDATE,
    label: 'Edit Edge',
  },
]

export function EditEdge() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <Title level={2}>Edit Edge</Title>
    </div>
  )
}

export default EditEdge
