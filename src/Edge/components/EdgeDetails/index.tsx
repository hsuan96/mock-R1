import { Button, Dropdown, Menu, Space, Tabs } from 'antd'
import { Redirect, useHistory, useParams } from 'react-router-dom'
import {
  ComingSoon,
  OrangeTabs,
  PageTitle,
  PrimaryButton,
} from '../../../components'
import { getEdgeDetailsPath } from '../../routes'
import { EdgeStatus } from '../../types'
import { HeaderRow, StatusBadge, TitleGroup } from './components'
import { EdgeDetailTabKey } from './constants'
import { EdgeDetailProvider, useEdgeDetailContext } from './EdgeDetailContext'
import { ManagementTab } from './ManagementTab'
import { OverviewTab } from './OverviewTab'

const { TabPane } = Tabs

interface EdgeDetailsRouteParams {
  edgeId: string
  tabName?: string
}

const VALID_TABS = Object.values(EdgeDetailTabKey)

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

interface EdgeDetailsContentProps {
  activeTab: EdgeDetailTabKey
}

function EdgeDetailsContent({ activeTab }: EdgeDetailsContentProps) {
  const history = useHistory()
  const edge = useEdgeDetailContext()

  const handleTabChange = (nextTab: string) => {
    history.push(getEdgeDetailsPath(edge.edgeId, nextTab))
  }

  return (
    <>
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

      <OrangeTabs activeKey={activeTab} onChange={handleTabChange}>
        <TabPane tab="Overview" key={EdgeDetailTabKey.OVERVIEW}>
          <OverviewTab />
        </TabPane>
        <TabPane tab="Management" key={EdgeDetailTabKey.MANAGEMENT}>
          <ManagementTab />
        </TabPane>
        <TabPane tab="Configuration" key={EdgeDetailTabKey.CONFIGURATION}>
          <ComingSoon padding="48px 0" />
        </TabPane>
      </OrangeTabs>
    </>
  )
}

export function EdgeDetails() {
  const { edgeId, tabName } = useParams<EdgeDetailsRouteParams>()
  const isValidTab = VALID_TABS.includes(tabName as EdgeDetailTabKey)

  if (!tabName || !isValidTab) {
    return (
      <Redirect to={getEdgeDetailsPath(edgeId, EdgeDetailTabKey.OVERVIEW)} />
    )
  }

  return (
    <EdgeDetailProvider edgeId={edgeId}>
      <EdgeDetailsContent activeTab={tabName as EdgeDetailTabKey} />
    </EdgeDetailProvider>
  )
}

export default EdgeDetails
