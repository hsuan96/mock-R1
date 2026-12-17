import { Tabs } from 'antd'
import { Redirect, useHistory, useParams } from 'react-router-dom'
import { ComingSoon, OrangeTabs } from '../../../components'
import { getEdgeDetailsPath } from '../../routes'
import { EdgeDetailTabKey } from './constants'
import { useEdgeDetail } from './EdgeDetailContext'
import { OverviewTab } from './OverviewTab'

const { TabPane } = Tabs

interface EdgeDetailsTabParams {
  tabName?: string
}

const VALID_TABS = Object.values(EdgeDetailTabKey)

export function EdgeDetails() {
  const history = useHistory()
  const { tabName } = useParams<EdgeDetailsTabParams>()
  const { edgeId } = useEdgeDetail()

  const isValidTab = VALID_TABS.includes(tabName as EdgeDetailTabKey)

  if (!tabName || !isValidTab) {
    return (
      <Redirect to={getEdgeDetailsPath(edgeId, EdgeDetailTabKey.OVERVIEW)} />
    )
  }

  const handleTabChange = (nextTab: string) => {
    history.push(getEdgeDetailsPath(edgeId, nextTab))
  }

  return (
    <OrangeTabs
      activeKey={tabName as EdgeDetailTabKey}
      onChange={handleTabChange}
    >
      <TabPane tab="Overview" key={EdgeDetailTabKey.OVERVIEW}>
        <OverviewTab />
      </TabPane>
      <TabPane tab="Management" key={EdgeDetailTabKey.MANAGEMENT}>
        <ComingSoon padding="48px 0" />
      </TabPane>
      <TabPane tab="Configuration" key={EdgeDetailTabKey.CONFIGURATION}>
        <ComingSoon padding="48px 0" />
      </TabPane>
    </OrangeTabs>
  )
}

export default EdgeDetails
