import { useEffect, useState } from 'react'
import {
  Button,
  Card,
  Col,
  message,
  Progress,
  Row,
  Statistic,
  Tabs,
} from 'antd'
import styled from 'styled-components'
import { EdgeOverviewSubTabKey } from '../../../../constants'
import {
  type EdgeLag,
  type EdgeLagFormValues,
  EdgeLagStatus,
  EdgePortType,
} from '../../../types'
import { EdgeLagDrawer } from '../../EdgeLagDrawer'
import { EdgeLagTable } from '../../EdgeLagTable'

const { TabPane } = Tabs

export interface OverviewTabProps {
  edgeId: string
  onAddLag?: () => void
}

const MetricsCard = styled(Card)`
  margin-bottom: 24px;
  background-color: #fafafa;
`

const MetricCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  gap: 8px;
`

const AlarmCheckCircle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #52c41a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
`

const MetricLabel = styled.span`
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
`

const LagHeaderActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
`

const ComingSoonWrapper = styled.div`
  padding: 32px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`

const createMockLags = (edgeId: string): EdgeLag[] => [
  {
    edgeId,
    lagId: 'lag-1',
    name: 'LAG2',
    description: 'Primary uplink LAG',
    portType: EdgePortType.LAN,
    status: EdgeLagStatus.UP,
    macAddress: '80:bc:37:22:7b:c1',
    ipAddress: '192.168.151.160/24',
  },
]

export function OverviewTab({ edgeId, onAddLag }: OverviewTabProps) {
  const [lags, setLags] = useState<EdgeLag[]>(() => createMockLags(edgeId))
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [editingLag, setEditingLag] = useState<EdgeLag | undefined>(undefined)

  useEffect(() => {
    setLags(createMockLags(edgeId))
  }, [edgeId])

  const handleOpenAddLag = () => {
    setEditingLag(undefined)
    setDrawerVisible(true)
    if (onAddLag) {
      onAddLag()
    }
  }

  const handleOpenEditLag = (record: EdgeLag) => {
    setEditingLag(record)
    setDrawerVisible(true)
  }

  const handleCloseDrawer = () => {
    setDrawerVisible(false)
    setEditingLag(undefined)
  }

  const handleSaveLag = async (values: EdgeLagFormValues) => {
    const trimmedDescription = values.description?.trim() ?? ''

    if (editingLag) {
      setLags((prev) =>
        prev.map((item) =>
          item.lagId === editingLag.lagId
            ? {
                ...item,
                name: values.name.trim(),
                description: trimmedDescription,
                portType: values.portType,
                status: values.status,
                macAddress: values.macAddress.trim(),
                ipAddress: values.ipAddress.trim(),
              }
            : item
        )
      )
      message.success('LAG updated successfully')
    } else {
      const newLag: EdgeLag = {
        edgeId,
        lagId: `lag-${Date.now()}`,
        name: values.name.trim(),
        description: trimmedDescription,
        portType: values.portType,
        status: values.status,
        macAddress: values.macAddress.trim(),
        ipAddress: values.ipAddress.trim(),
      }
      setLags((prev) => [...prev, newLag])
      message.success('LAG created successfully')
    }

    handleCloseDrawer()
  }

  const handleDeleteLags = (records: EdgeLag[]) => {
    const idsToDelete = records.map((item) => item.lagId)
    setLags((prev) => prev.filter((item) => !idsToDelete.includes(item.lagId)))
    message.success('LAG deleted successfully')
  }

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
                    <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.45)' }}>
                      Ports
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 600 }}>8</div>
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
          <LagHeaderActions>
            <Button type="link" onClick={handleOpenAddLag}>
              Add LAG
            </Button>
          </LagHeaderActions>
          <EdgeLagTable
            dataSource={lags}
            onEdit={handleOpenEditLag}
            onDelete={handleDeleteLags}
          />
        </TabPane>
        <TabPane tab="Sub-Interfaces" key={EdgeOverviewSubTabKey.SUB_INTERFACES}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
      </Tabs>

      <EdgeLagDrawer
        visible={drawerVisible}
        initialValues={editingLag}
        onSubmit={handleSaveLag}
        onCancel={handleCloseDrawer}
      />
    </div>
  )
}

export default OverviewTab
