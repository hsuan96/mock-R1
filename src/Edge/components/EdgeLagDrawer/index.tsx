import { useEffect, useState } from 'react'
import { Button, Drawer, Form, Input, Select } from 'antd'
import { PrimaryButton } from '../../../components'
import { EdgeLagStatus, EdgePortType } from '../../types'
import { DrawerFooter } from './components'

export interface EdgeLagFormValues {
  name: string
  description?: string
  portType: EdgePortType
  status: EdgeLagStatus
  macAddress: string
  ipAddress: string
}

interface EdgeLagDrawerProps {
  isVisible: boolean
  initialValues?: Partial<EdgeLagFormValues>
  onSubmit: (values: EdgeLagFormValues) => Promise<void> | void
  onCancel: () => void
}

const PORT_TYPE_OPTIONS = Object.values(EdgePortType)
const LAG_STATUS_OPTIONS = Object.values(EdgeLagStatus)

const PORT_TYPE_LABEL_MAP: Record<EdgePortType, string> = {
  [EdgePortType.WAN]: 'WAN',
  [EdgePortType.LAN]: 'LAN',
}

const LAG_STATUS_LABEL_MAP: Record<EdgeLagStatus, string> = {
  [EdgeLagStatus.UP]: 'Up',
  [EdgeLagStatus.DOWN]: 'Down',
  [EdgeLagStatus.UNKNOWN]: 'Unknown',
}

const MAC_ADDRESS_PATTERN = /^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/
const IP_ADDRESS_PATTERN =
  /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}(\/(3[0-2]|[12]?\d))?$/

export function EdgeLagDrawer({
  isVisible,
  initialValues,
  onSubmit,
  onCancel,
}: EdgeLagDrawerProps) {
  const [form] = Form.useForm<EdgeLagFormValues>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEdit = Boolean(initialValues)

  useEffect(() => {
    if (!isVisible) {
      form.resetFields()
      return
    }

    if (initialValues) {
      form.setFieldsValue({
        name: initialValues.name,
        description: initialValues.description,
        portType: initialValues.portType,
        status: initialValues.status,
        macAddress: initialValues.macAddress,
        ipAddress: initialValues.ipAddress,
      })
      return
    }

    form.resetFields()
    form.setFieldsValue({
      status: EdgeLagStatus.UP,
    })
  }, [form, initialValues, isVisible])

  const handleFinish = async (values: EdgeLagFormValues) => {
    setIsSubmitting(true)
    try {
      await onSubmit(values)
      form.resetFields()
    } catch {
      // Errors are handled by caller / API layer
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Drawer
      title={isEdit ? 'Edit LAG' : 'Add LAG'}
      placement="right"
      width={420}
      visible={isVisible}
      onClose={handleClose}
      destroyOnClose
      footer={
        <DrawerFooter>
          <Button onClick={handleClose}>Cancel</Button>
          <PrimaryButton loading={isSubmitting} onClick={() => form.submit()}>
            Save
          </PrimaryButton>
        </DrawerFooter>
      }
    >
      <Form<EdgeLagFormValues>
        form={form}
        layout="vertical"
        onFinish={handleFinish}
      >
        <Form.Item
          label="LAG Name"
          name="name"
          rules={[{ required: true, message: 'please enter LAG Name' }]}
        >
          <Input placeholder="Enter LAG Name" />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <Input.TextArea rows={3} placeholder="Enter description" />
        </Form.Item>

        <Form.Item
          label="Port Type"
          name="portType"
          rules={[{ required: true, message: 'please select Port Type' }]}
        >
          <Select placeholder="Select Port Type">
            {PORT_TYPE_OPTIONS.map((portType) => (
              <Select.Option key={portType} value={portType}>
                {PORT_TYPE_LABEL_MAP[portType]}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Status"
          name="status"
          rules={[{ required: true, message: 'please select Status' }]}
        >
          <Select placeholder="Select Status" disabled={isEdit}>
            {LAG_STATUS_OPTIONS.map((status) => (
              <Select.Option key={status} value={status}>
                {LAG_STATUS_LABEL_MAP[status]}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Interface MAC"
          name="macAddress"
          rules={[
            { required: true, message: 'please enter Interface MAC' },
            {
              pattern: MAC_ADDRESS_PATTERN,
              message: 'Invalid MAC address format (e.g. 80:bc:37:22:7b:c1)',
            },
          ]}
        >
          <Input placeholder="e.g. 80:bc:37:22:7b:c1" />
        </Form.Item>

        <Form.Item
          label="IP Address"
          name="ipAddress"
          rules={[
            { required: true, message: 'please enter IP Address' },
            {
              pattern: IP_ADDRESS_PATTERN,
              message: 'Invalid IP address format (e.g. 192.168.151.160/24)',
            },
          ]}
        >
          <Input placeholder="e.g. 192.168.151.160/24" />
        </Form.Item>
      </Form>
    </Drawer>
  )
}

export default EdgeLagDrawer
