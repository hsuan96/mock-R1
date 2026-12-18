import { Column, type ColumnConfig } from '@ant-design/charts'
import { Col, Row, Tooltip } from 'antd'
import {
  ChartCard,
  ChartContainer,
  ChartTitle,
  DashboardPanel,
  ReportCard,
  ReportCardCaption,
  ReportCardStack,
  ReportCardTitle,
  ReportCardValue,
  ToolbarRow,
  ViewToggleButton,
} from './components'

interface AirtimeMetricItem {
  id: string
  title: string
  value: string
  timeRange: string
}

interface TopApAirtimeItem {
  apName: string
  utilization: number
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

const TOP_APS_CHART_CONFIG: ColumnConfig = {
  data: TOP_APS_AIRTIME_DATA,
  xField: 'apName',
  yField: 'utilization',
  autoFit: true,
  color: '#5B9BD5',
  columnWidthRatio: 0.58,
  meta: {
    utilization: {
      min: 0,
      max: 70,
      tickInterval: 10,
    },
  },
  xAxis: {
    label: {
      autoHide: {
        type: 'equidistance',
        cfg: {
          minGap: 24,
        },
      },
      autoRotate: false,
      style: {
        fontSize: 11,
        fill: 'rgba(0, 0, 0, 0.45)',
      },
    },
    line: {
      style: {
        stroke: '#e8e8e8',
      },
    },
    tickLine: null,
  },
  yAxis: {
    min: 0,
    max: 70,
    tickInterval: 10,
    label: {
      formatter: (value: string) => `${Number(value).toFixed(2)}%`,
      style: {
        fontSize: 11,
        fill: 'rgba(0, 0, 0, 0.45)',
      },
    },
    grid: {
      line: {
        style: {
          stroke: '#efefef',
          lineWidth: 1,
        },
      },
    },
  },
  tooltip: {
    formatter: (datum) => ({
      name: 'Airtime Utilization',
      value: `${Number(datum.utilization).toFixed(2)}%`,
    }),
  },
}

export function ManagementTab() {
  return (
    <div>
      <ToolbarRow>
        <Tooltip title="Coming Soon...">
          <ViewToggleButton type="button" aria-label="Toggle view">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <line
                x1="2"
                y1="3.5"
                x2="12"
                y2="3.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <line
                x1="2"
                y1="7"
                x2="12"
                y2="7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <line
                x1="2"
                y1="10.5"
                x2="12"
                y2="10.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </ViewToggleButton>
        </Tooltip>
      </ToolbarRow>

      <DashboardPanel>
        <Row gutter={[16, 16]} align="stretch">
          <Col xs={24} md={8} lg={7} xl={6}>
            <ReportCardStack>
              {AIRTIME_METRICS.map((metric) => (
                <ReportCard key={metric.id} bordered={false}>
                  <div>
                    <ReportCardTitle>{metric.title}</ReportCardTitle>
                    <ReportCardValue>{metric.value}</ReportCardValue>
                  </div>
                  <ReportCardCaption>{metric.timeRange}</ReportCardCaption>
                </ReportCard>
              ))}
            </ReportCardStack>
          </Col>

          <Col xs={24} md={16} lg={17} xl={18}>
            <ChartCard bordered={false}>
              <ChartTitle>Top APs by Airtime Utilization</ChartTitle>
              <ChartContainer>
                <Column {...TOP_APS_CHART_CONFIG} />
              </ChartContainer>
            </ChartCard>
          </Col>
        </Row>
      </DashboardPanel>
    </div>
  )
}

export default ManagementTab
