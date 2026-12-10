import { useEffect } from 'react'
import { Button, Form, Input, Select } from 'antd'
import styled from 'styled-components'
import { type Edge, type EdgeFormValues, Venue } from '../../types'

export interface EdgeFormProps {
  initialValues?: Partial<Edge>
  isEdit?: boolean
  submitText?: string
  loading?: boolean
  onSubmit: (values: EdgeFormValues) => Promise<void> | void
  onCancel: () => void
}

// Note: [convention] 放 components.tsx
const FormContainer = styled.div`
  max-width: 480px;
`

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
`

const VENUE_OPTIONS = Object.values(Venue)
const SERIAL_NUMBER_PATTERN = /^\d{6}$/

export function EdgeForm({
  initialValues,
  isEdit = false, // Note: isEdit 可以從 initialValus 推導出來
  submitText = 'Add', // submitText 是 Add/Update 也可以從 initialValus 推導出來
  loading = false,
  onSubmit,
  onCancel,
}: EdgeFormProps) {
  const [form] = Form.useForm<EdgeFormValues>()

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
              message: 'Serial Number must be 6 digits',
            },
          ]}
        >
          <Input
            placeholder="Enter 6-digit Serial Number"
            maxLength={6}
            disabled={isEdit}
          />
        </Form.Item>

        <Form.Item label="Description" name="description">
          <Input.TextArea rows={4} placeholder="Enter description" />
        </Form.Item>

        <ButtonGroup>
          <Button type="primary" htmlType="submit" loading={loading}>
            {submitText}
          </Button>
          <Button htmlType="button" onClick={onCancel}>
            Cancel
          </Button>
        </ButtonGroup>
      </Form>
    </FormContainer>
  )
}

export default EdgeForm
