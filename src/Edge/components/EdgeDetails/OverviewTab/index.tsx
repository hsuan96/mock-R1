import { Button, Col, Progress, Row, Statistic, Tabs } from 'antd'
import { EdgeLagTable } from '../../EdgeLagTable'
import {
  AlarmCheckCircle,
  ComingSoonWrapper,
  MetricCenter,
  MetricLabel,
  MetricsCard,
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

export interface OverviewTabProps {
  edgeId: string
}

export function OverviewTab({ edgeId }: OverviewTabProps) {
  return (
    <div>
      <MetricsCard bordered={false}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <AlarmCheckCircle aria-hidden="true">✓</AlarmCheckCircle>
              <MetricLabel>No active alarms</MetricLabel>
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <Progress
                type="circle"
                percent={100}
                width={80}
                strokeColor="#52c41a"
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
              <Statistic title="Storage Usage" value="27.3" suffix="GB (7%)" />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <Statistic title="Memory Usage" value="5.86" suffix="GB (13%)" />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <Statistic title="CPU Usage" value={18} suffix="%" />
            </MetricCenter>
          </Col>
          <Col xs={24} sm={12} md={4}>
            <MetricCenter>
              <Button type="link">More Details</Button>
            </MetricCenter>
          </Col>
        </Row>
      </MetricsCard>

      <Tabs defaultActiveKey={EdgeOverviewSubTabKey.LAGS}>
        <TabPane tab="Monitor" key={EdgeOverviewSubTabKey.MONITOR}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
        <TabPane tab="Ports" key={EdgeOverviewSubTabKey.PORTS}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
        <TabPane tab="LAGs" key={EdgeOverviewSubTabKey.LAGS}>
          <EdgeLagTable edgeId={edgeId} />
        </TabPane>
        <TabPane tab="Sub-Interfaces" key={EdgeOverviewSubTabKey.SUB_INTERFACES}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
      </Tabs>
    </div>
  )
}

export default OverviewTab
