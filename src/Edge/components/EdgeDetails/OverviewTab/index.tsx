import { useContext } from 'react'
import { Col, Progress, Row, Tabs } from 'antd'
import { ThemeColor } from '../../../../constants'
import { EdgeLagTable } from '../../EdgeLagTable'
import { EdgeDetailContext } from '../EdgeDetailContext'
import {
  AlarmCheckCircle,
  ComingSoonWrapper,
  MetricCenter,
  MetricLabel,
  MetricsCard,
  MetricStatistic,
  MoreDetailsButton,
  OverviewSubTabs,
  PortsCount,
  PortsLabel,
} from './components'

const { TabPane } = Tabs

// Note: EdgeOverviewSubTabKey 僅供 OverviewTab 使用，故內聚於元件主檔管理
enum EdgeOverviewSubTabKey {
  MONITOR = 'monitor',
  PORTS = 'ports',
  LAGS = 'lags',
  SUB_INTERFACES = 'sub-interfaces',
}

export function OverviewTab() {
  const edge = useContext(EdgeDetailContext)

  if (!edge) {
    return null
  }

  return (
    <div>
      <MetricsCard bordered={false}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <AlarmCheckCircle aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 4.5"
                    stroke="#ffffff"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </AlarmCheckCircle>
              <MetricLabel>No active alarms</MetricLabel>
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <Progress
                type="circle"
                percent={100}
                width={96}
                strokeWidth={7}
                strokeColor={ThemeColor.SUCCESS}
                format={() => (
                  <div>
                    <PortsLabel>Ports</PortsLabel>
                    <PortsCount>8</PortsCount>
                  </div>
                )}
              />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <MetricStatistic
                title="Storage Usage"
                value="27.3"
                suffix="GB (7%)"
              />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <MetricStatistic
                title="Memory Usage"
                value="5.86"
                suffix="GB (13%)"
              />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <MetricStatistic title="CPU Usage" value={18} suffix="%" />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <MoreDetailsButton type="link">More Details</MoreDetailsButton>
            </MetricCenter>
          </Col>
        </Row>
      </MetricsCard>

      <OverviewSubTabs defaultActiveKey={EdgeOverviewSubTabKey.LAGS}>
        <TabPane tab="Monitor" key={EdgeOverviewSubTabKey.MONITOR}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
        <TabPane tab="Ports" key={EdgeOverviewSubTabKey.PORTS}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
        <TabPane tab="LAGs" key={EdgeOverviewSubTabKey.LAGS}>
          <EdgeLagTable edgeId={edge.edgeId} />
        </TabPane>
        <TabPane tab="Sub-Interfaces" key={EdgeOverviewSubTabKey.SUB_INTERFACES}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
      </OverviewSubTabs>
    </div>
  )
}

export default OverviewTab
