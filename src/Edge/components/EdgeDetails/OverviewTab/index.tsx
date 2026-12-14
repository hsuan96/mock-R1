import { useMemo, useState } from 'react'
import {
  Button,
  Col,
  message,
  Progress,
  Row,
  Spin,
  Statistic,
  Tabs,
} from 'antd'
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
import {
  AlarmCheckCircle,
  ComingSoonWrapper,
  LagHeaderActions,
  MetricCenter,
  MetricLabel,
  MetricsCard,
  PortsCount,
  PortsLabel,
} from './components'

const { TabPane } = Tabs

export interface OverviewTabProps {
  edgeId: string
}

export function OverviewTab({ edgeId }: OverviewTabProps) {
  const [isDrawerVisible, setIsDrawerVisible] = useState(false)
  const [editingLag, setEditingLag] = useState<EdgeLag | undefined>(undefined)

  const { data, isLoading } = useGetLagListQuery(edgeId, { skip: !edgeId })
  const [createLag] = useCreateLagMutation()
  const [updateLag] = useUpdateLagMutation()
  const [deleteLags, { isLoading: isDeleting }] = useDeleteLagsMutation()

  const handleOpenAddLag = () => {
    setEditingLag(undefined)
    setIsDrawerVisible(true)
  }

  const handleOpenEditLag = (record: EdgeLag) => {
    setEditingLag(record)
    setIsDrawerVisible(true)
  }

  const handleCloseDrawer = () => {
    setIsDrawerVisible(false)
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
      throw error
    }
  }

  const handleDeleteLags = async (lagIds: string[]) => {
    try {
      await deleteLags(lagIds).unwrap()
      message.success('LAG deleted successfully')
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete LAG'))
      throw error
    }
  }

  const drawerInitialValues = useMemo<Partial<EdgeLagFormValues> | undefined>(
    () =>
      editingLag
        ? {
            name: editingLag.name,
            description: editingLag.description,
            portType: editingLag.portType,
            status: editingLag.status,
            macAddress: editingLag.macAddress,
            ipAddress: editingLag.ipAddress,
          }
        : undefined,
    [editingLag]
  )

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
          <LagHeaderActions>
            <Button type="link" onClick={handleOpenAddLag}>
              Add LAG
            </Button>
          </LagHeaderActions>
          <Spin spinning={isLoading || isDeleting}>
            <EdgeLagTable
              dataSource={data?.list ?? []}
              onEdit={handleOpenEditLag}
              onDelete={handleDeleteLags}
            />
          </Spin>
        </TabPane>
        <TabPane tab="Sub-Interfaces" key={EdgeOverviewSubTabKey.SUB_INTERFACES}>
          <ComingSoonWrapper>Coming Soon...</ComingSoonWrapper>
        </TabPane>
      </Tabs>

      <EdgeLagDrawer
        isVisible={isDrawerVisible}
        initialValues={drawerInitialValues}
        onSubmit={handleSaveLag}
        onCancel={handleCloseDrawer}
      />
    </div>
  )
}

export default OverviewTab
