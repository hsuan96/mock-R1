import { Typography } from 'antd'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'

const { Title } = Typography

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edge',
  },
]

export function EdgeList() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <Title level={2}>RUCKUS Edge</Title>
    </div>
  )
}

export default EdgeList
