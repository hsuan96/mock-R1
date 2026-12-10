import {
  Badge,
  Button,
  Dropdown,
  Menu,
  Result,
  Space,
  Spin,
  Tabs,
  Typography,
} from 'antd'
import { generatePath, useHistory, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { EdgeDetailTabKey, RoutePath } from '../../../constants'
import { OverviewTab } from '../../../Edge/components/EdgeDetails/OverviewTab'
import { useGetEdgeQuery } from '../../../Edge/services'
import { EdgeStatus } from '../../../Edge/types'

const { Title } = Typography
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

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
`

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

const PageTitle = styled(Title)`
  && {
    margin-bottom: 0;
  }
`

const ComingSoonWrapper = styled.div`
  padding: 48px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`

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

  const activeTab = VALID_TABS.includes(tabName as EdgeDetailTabKey)
    ? (tabName as EdgeDetailTabKey)
    : EdgeDetailTabKey.OVERVIEW

  const handleTabChange = (nextTab: string) => {
    history.push(
      generatePath(RoutePath.EDGE_DETAILS_TAB, {
        edgeId,
        tabName: nextTab,
      })
    )
  }

  const handleBackToList = () => {
    history.push(RoutePath.EDGES)
  }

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
