import { useEffect } from 'react'
import { Button, Form, Input, Select } from 'antd'
import { useHistory } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { type Edge, type EdgeFormValues, Venue } from '../../types'
import { ButtonGroup, FormContainer } from './components'

export interface EdgeFormProps {
  initialValues?: Partial<Edge>
  onSubmit: (values: EdgeFormValues) => Promise<void> | void
  onCancel?: () => void
}

const VENUE_OPTIONS = Object.values(Venue)
const SERIAL_NUMBER_PATTERN = /^\d{8}$/

export function EdgeForm({ initialValues, onSubmit, onCancel }: EdgeFormProps) {
  const history = useHistory()
  const [form] = Form.useForm<EdgeFormValues>()

  const isEdit = Boolean(initialValues)
  const submitText = isEdit ? 'Save' : 'Add'

  useEffect(() => {
    if (!initialValues) {
      return
    }
    form.setFieldsValue({
      venue: initialValues.venue,
      cluster: initialValues.cluster,
      name: initialValues.name,
      serialNumber:
        initialValues.serialNumber !== undefined
          ? String(initialValues.serialNumber)
          : undefined,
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
    if (onCancel) {
      onCancel()
      return
    }
    history.push(RoutePath.EDGES)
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

        <Form.Item label="Cluster" name="cluster">
          <Input placeholder="Enter Cluster name" />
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
          <Button type="primary" htmlType="submit">
            {submitText}
          </Button>
          <Button htmlType="button" onClick={handleCancel}>
            Cancel
          </Button>
        </ButtonGroup>
      </Form>
    </FormContainer>
  )
}

export default EdgeForm
