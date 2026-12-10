import { useState } from 'react'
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
  useCreateLagMutation,
  useDeleteLagsMutation,
  useGetLagListQuery,
  useUpdateLagMutation,
} from '../../../services'
import { type EdgeLag, type EdgeLagFormValues } from '../../../types'
import { getApiErrorMessage } from '../../../utils'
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

export function OverviewTab({ edgeId, onAddLag }: OverviewTabProps) {
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [editingLag, setEditingLag] = useState<EdgeLag | undefined>(undefined)

  const { data, isLoading } = useGetLagListQuery(edgeId, { skip: !edgeId })
  const [createLag, { isLoading: isCreating }] = useCreateLagMutation()
  const [updateLag, { isLoading: isUpdating }] = useUpdateLagMutation()
  const [deleteLags, { isLoading: isDeleting }] = useDeleteLagsMutation()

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

    try {
      if (editingLag) {
        await updateLag({
          lagId: editingLag.lagId,
          name: values.name.trim(),
          description: trimmedDescription,
          portType: values.portType,
          macAddress: values.macAddress.trim(),
          ipAddress: values.ipAddress.trim(),
        }).unwrap()
        message.success('LAG updated successfully')
      } else {
        await createLag({
          edgeId,
          name: values.name.trim(),
          description: trimmedDescription,
          portType: values.portType,
          macAddress: values.macAddress.trim(),
          ipAddress: values.ipAddress.trim(),
        }).unwrap()
        message.success('LAG created successfully')
      }
      handleCloseDrawer()
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to save LAG'))
    }
  }

  const handleDeleteLags = async (records: EdgeLag[]) => {
    try {
      const idsToDelete = records.map((item) => item.lagId)
      await deleteLags(idsToDelete).unwrap()
      message.success('LAG deleted successfully')
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete LAG'))
    }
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
            dataSource={data?.list ?? []}
            loading={isLoading || isDeleting}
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
        loading={isCreating || isUpdating}
        onSubmit={handleSaveLag}
        onCancel={handleCloseDrawer}
      />
    </div>
  )
}

export default OverviewTab
