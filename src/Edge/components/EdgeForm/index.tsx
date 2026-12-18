import { useEffect } from 'react'
import { Button, Form, Input, Select } from 'antd'
import { PrimaryButton } from '../../../components'
import { useGetEdgeClusterListQuery } from '../../services'
import { Venue } from '../../types'
import { ButtonGroup, FormContainer } from './components'

export interface EdgeFormValues {
  venue: Venue
  clusterId: string
  name: string
  serialNumber: string
  description?: string
}

interface EdgeFormProps {
  initialValues?: Partial<EdgeFormValues>
  onSubmit: (values: EdgeFormValues) => Promise<void> | void
  onCancel: () => void
}

const VENUE_OPTIONS = Object.values(Venue)
const SERIAL_NUMBER_PATTERN = /^\d{8}$/

export function EdgeForm({ initialValues, onSubmit, onCancel }: EdgeFormProps) {
  const [form] = Form.useForm<EdgeFormValues>()
  const { data: clusterResult, isLoading: isClustersLoading } =
    useGetEdgeClusterListQuery()
  const clusters = clusterResult?.list ?? []

  const isEdit = Boolean(initialValues)
  const submitText = isEdit ? 'Save' : 'Add'

  useEffect(() => {
    if (!initialValues) {
      return
    }
    form.setFieldsValue({
      venue: initialValues.venue,
      clusterId: initialValues.clusterId,
      name: initialValues.name,
      serialNumber: initialValues.serialNumber,
      description: initialValues.description,
    })
  }, [form, initialValues])

  const handleFinish = async (values: EdgeFormValues) => {
    try {
      await onSubmit(values)
    } catch {
      // Errors are handled by caller / API layer
    }
  }

  const handleCancel = () => {
    onCancel()
  }

  return (
    <FormContainer>
      <Form<EdgeFormValues>
        form={form}
        layout="vertical"
        onFinish={handleFinish}
      >
        <Form.Item
          label="Venue"
          name="venue"
          rules={[{ required: true, message: 'please enter Venue' }]}
        >
          <Select placeholder="Select Venue">
            {VENUE_OPTIONS.map((venue) => (
              <Select.Option key={venue} value={venue}>
                {venue}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Cluster"
          name="clusterId"
          rules={[{ required: true, message: 'please select Cluster' }]}
        >
          <Select
            placeholder="Select Cluster"
            disabled={isEdit}
            loading={isClustersLoading}
          >
            {clusters.map((cluster) => (
              <Select.Option key={cluster.clusterId} value={cluster.clusterId}>
                {cluster.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="RUCKUS Edge Name"
          name="name"
          rules={[
            { required: true, message: 'please enter RUCKUS Edge Name' },
          ]}
        >
          <Input placeholder="Enter RUCKUS Edge Name" />
        </Form.Item>

        <Form.Item
          label="Serial Number"
          name="serialNumber"
          rules={[
            { required: true, message: 'please enter Serial Number' },
            {
              pattern: SERIAL_NUMBER_PATTERN,
              message: 'Serial Number must be 8 digits',
            },
          ]}
        >
          <Input
            placeholder="Enter 8-digit Serial Number"
            maxLength={8}
            disabled={isEdit}
          />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <Input.TextArea rows={4} placeholder="Enter description" />
        </Form.Item>

        <ButtonGroup>
          <PrimaryButton htmlType="submit">{submitText}</PrimaryButton>
          <Button htmlType="button" onClick={handleCancel}>
            Cancel
          </Button>
        </ButtonGroup>
      </Form>
    </FormContainer>
  )
}

export default EdgeForm
