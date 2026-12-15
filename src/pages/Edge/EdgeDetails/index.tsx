import {
  Badge,
  Button,
  Dropdown,
  Menu,
  Result,
  Space,
  Spin,
  Tabs,
} from 'antd'
import { Redirect, useHistory, useParams } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { OverviewTab } from '../../../Edge/components'
import { getEdgeDetailsPath } from '../../../Edge/routes'
import { useGetEdgeQuery } from '../../../Edge/services'
import { EdgeStatus } from '../../../Edge/types'
import {
  ComingSoonWrapper,
  HeaderRow,
  PageTitle,
  TitleGroup,
} from './components'
import { EdgeDetailTabKey } from './constants'

const { TabPane } = Tabs

interface EdgeDetailsParams {
  edgeId: string
  tabName?: string
}

const STATUS_DOT_MAP: Record<EdgeStatus, 'success' | 'error' | 'default'> = {
  [EdgeStatus.UP]: 'success',
  [EdgeStatus.DOWN]: 'error',
  [EdgeStatus.UNKNOWN]: 'default',
}

const VALID_TABS = Object.values(EdgeDetailTabKey)

const moreActionsMenu = (
  <Menu>
    <Menu.Item key="restart">Restart</Menu.Item>
    <Menu.Item key="reset">Reset</Menu.Item>
  </Menu>
)

export function EdgeDetailsPage() {
  const history = useHistory()
  const { edgeId, tabName } = useParams<EdgeDetailsParams>()
  const { data: edge, isLoading, isError } = useGetEdgeQuery(edgeId, {
    skip: !edgeId,
  })

  const isValidTab = VALID_TABS.includes(tabName as EdgeDetailTabKey)

  const handleTabChange = (nextTab: string) => {
    history.push(getEdgeDetailsPath(edgeId, nextTab))
  }

  const handleBackToList = () => {
    history.push(RoutePath.EDGES)
  }

  if (!tabName || !isValidTab) {
    return (
      <Redirect to={getEdgeDetailsPath(edgeId, EdgeDetailTabKey.OVERVIEW)} />
    )
  }

  const activeTab = tabName as EdgeDetailTabKey

  if (isLoading) {
    return <Spin />
  }

  if (isError || !edge) {
    return (
      <Result
        status="404"
        title="Edge not found"
        extra={
          <Button type="primary" onClick={handleBackToList}>
            Back to RUCKUS Edges
          </Button>
        }
      />
    )
  }

  const breadcrumbItems = [
    {
      key: RoutePath.EDGES,
      label: 'RUCKUS Edges',
      path: RoutePath.EDGES,
    },
    {
      key: edge.edgeId,
      label: edge.name,
    },
  ]

  return (
    <div>
      <PageBreadcrumb items={breadcrumbItems} />
      <HeaderRow>
        <TitleGroup>
          <PageTitle level={2}>{edge.name}</PageTitle>
          <Badge status={STATUS_DOT_MAP[edge.status] ?? 'default'} />
        </TitleGroup>
        <Space>
          <Button>Last 24 Hours</Button>
          <Dropdown overlay={moreActionsMenu}>
            <Button>More Actions</Button>
          </Dropdown>
          <Button type="primary">Configure</Button>
        </Space>
      </HeaderRow>

      {/* Note: Tabs 的管理最終以 R1 convention 為準 */}
      <Tabs activeKey={activeTab} onChange={handleTabChange}>
        <TabPane tab="Overview" key={EdgeDetailTabKey.OVERVIEW}>
          <OverviewTab edgeId={edge.edgeId} />
        </TabPane>
        <TabPane tab="Management" key={EdgeDetailTabKey.MANAGEMENT}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
        <TabPane tab="Configuration" key={EdgeDetailTabKey.CONFIGURATION}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default EdgeDetailsPage
