import { Button, Dropdown, Menu, Space } from 'antd'
import { useParams } from 'react-router-dom'
import { PageBreadcrumb, PageTitle, PrimaryButton } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeDetailProvider, EdgeDetails } from '../../../Edge/components'
import { useEdgeDetail } from '../../../Edge/components/EdgeDetails/EdgeDetailContext'
import { EdgeStatus } from '../../../Edge/types'
import { HeaderRow, StatusBadge, TitleGroup } from './components'

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
]

interface EdgeDetailsParams {
  edgeId: string
}

const STATUS_DOT_MAP: Record<EdgeStatus, 'success' | 'error' | 'default'> = {
  [EdgeStatus.UP]: 'success',
  [EdgeStatus.DOWN]: 'error',
  [EdgeStatus.UNKNOWN]: 'default',
}

const moreActionsMenu = (
  <Menu>
    <Menu.Item key="restart">Restart</Menu.Item>
    <Menu.Item key="reset">Reset</Menu.Item>
  </Menu>
)

function EdgeDetailsContent() {
  const edge = useEdgeDetail()

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <HeaderRow>
        <TitleGroup>
          <PageTitle>{edge.name}</PageTitle>
          <StatusBadge status={STATUS_DOT_MAP[edge.status] ?? 'default'} />
        </TitleGroup>
        <Space>
          <Button>Last 24 Hours</Button>
          <Dropdown overlay={moreActionsMenu}>
            <Button>More Actions</Button>
          </Dropdown>
          <PrimaryButton>Configure</PrimaryButton>
        </Space>
      </HeaderRow>

      <EdgeDetails />
    </div>
  )
}

export function EdgeDetailsPage() {
  const { edgeId } = useParams<EdgeDetailsParams>()

  return (
    <EdgeDetailProvider edgeId={edgeId}>
      <EdgeDetailsContent />
    </EdgeDetailProvider>
  )
}

export default EdgeDetailsPage
