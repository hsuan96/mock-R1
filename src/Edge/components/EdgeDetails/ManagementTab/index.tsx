import { MenuOutlined } from '@ant-design/icons'
import { Col, Row, Tooltip } from 'antd'
import {
  DashboardPanel,
  ReportCardStack,
  ToolbarRow,
  ViewToggleButton,
} from './components'
import { ReportCard } from './ReportCard'
import {
  TopApsAirtimeChart,
  type TopApAirtimeItem,
} from './TopApsAirtimeChart'

interface AirtimeMetricItem {
  id: string
  title: string
  value: string
  timeRange: string
}

const DEFAULT_TIME_RANGE = 'Time Range: 06/07/2026 02:35 PM-06/08/2026 02:35 PM'

const AIRTIME_METRICS: AirtimeMetricItem[] = [
  {
    id: 'band-24',
    title: 'Airtime Utilization 2.4 GHz',
    value: '91.64%',
    timeRange: DEFAULT_TIME_RANGE,
  },
  {
    id: 'band-5',
    title: 'Airtime Utilization 5 GHz',
    value: '40.33%',
    timeRange: DEFAULT_TIME_RANGE,
  },
  {
    id: 'band-6',
    title: 'Airtime Utilization 6(5) GHz',
    value: '5.06%',
    timeRange: DEFAULT_TIME_RANGE,
  },
]

const TOP_APS_AIRTIME_DATA: TopApAirtimeItem[] = [
  { apName: 'R370_116_89', utilization: 66.2 },
  { apName: 'R650-2A:14', utilization: 62.0 },
  { apName: 'AP#492372003431', utilization: 61.8 },
  { apName: 'R750-8F:21', utilization: 61.0 },
  { apName: 'R550-9D:C0', utilization: 60.4 },
  { apName: 'R510-4C:08', utilization: 58.9 },
  { apName: 'R575_117_182##', utilization: 58.2 },
  { apName: 'R350-1E:90', utilization: 58.2 },
  { apName: 'R710-AP-RRM', utilization: 57.9 },
  { apName: 'R850-7B:33', utilization: 56.5 },
]

export function ManagementTab() {
  return (
    <div>
      <ToolbarRow>
        <Tooltip title="Coming Soon...">
          <ViewToggleButton type="button" aria-label="Toggle view">
            <MenuOutlined />
          </ViewToggleButton>
        </Tooltip>
      </ToolbarRow>

      <DashboardPanel>
        <Row gutter={[16, 16]} align="stretch">
          <Col xs={24} md={8} lg={7} xl={6}>
            <ReportCardStack>
              {AIRTIME_METRICS.map((metric) => (
                <ReportCard
                  key={metric.id}
                  title={metric.title}
                  value={metric.value}
                  caption={metric.timeRange}
                />
              ))}
            </ReportCardStack>
          </Col>

          <Col xs={24} md={16} lg={17} xl={18}>
            <TopApsAirtimeChart data={TOP_APS_AIRTIME_DATA} />
          </Col>
        </Row>
      </DashboardPanel>
    </div>
  )
}

export default ManagementTab
