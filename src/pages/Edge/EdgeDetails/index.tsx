import { Button, Dropdown, Menu, Result, Space, Spin, Tabs } from 'antd'
import { Redirect, useHistory, useParams } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { OverviewTab } from '../../../Edge/components'
import { EdgeDetailContext } from '../../../Edge/components/EdgeDetails/EdgeDetailContext'
import { getEdgeDetailsPath } from '../../../Edge/routes'
import { useGetEdgeQuery } from '../../../Edge/services'
import { EdgeStatus } from '../../../Edge/types'
import {
  ComingSoonWrapper,
  ConfigureButton,
  DetailTabs,
  HeaderRow,
  PageTitle,
  StatusBadge,
  TitleGroup,
} from './components'
import { EdgeDetailTabKey } from './constants'

const { TabPane } = Tabs

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
]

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

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <HeaderRow>
        <TitleGroup>
          <PageTitle level={2}>{edge.name}</PageTitle>
          <StatusBadge status={STATUS_DOT_MAP[edge.status] ?? 'default'} />
        </TitleGroup>
        <Space>
          <Button>Last 24 Hours</Button>
          <Dropdown overlay={moreActionsMenu}>
            <Button>More Actions</Button>
          </Dropdown>
          <ConfigureButton type="primary">Configure</ConfigureButton>
        </Space>
      </HeaderRow>

      {/* Note: Tabs 的管理最終以 R1 convention 為準 */}
      <EdgeDetailContext.Provider value={edge}>
        <DetailTabs activeKey={activeTab} onChange={handleTabChange}>
          <TabPane tab="Overview" key={EdgeDetailTabKey.OVERVIEW}>
            <OverviewTab />
          </TabPane>
          <TabPane tab="Management" key={EdgeDetailTabKey.MANAGEMENT}>
            <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
          </TabPane>
          <TabPane tab="Configuration" key={EdgeDetailTabKey.CONFIGURATION}>
            <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
          </TabPane>
        </DetailTabs>
      </EdgeDetailContext.Provider>
    </div>
  )
}

export default EdgeDetailsPage
