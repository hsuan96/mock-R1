import { useState } from 'react'
import { message, Typography } from 'antd'
import { useHistory } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeForm } from '../../../Edge/components/EdgeForm'
import { type EdgeFormValues } from '../../../Edge/types'
import { buildCreateEdgePayload } from './utils'

const { Title } = Typography

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
  {
    key: RoutePath.EDGE_CREATE,
    label: 'Add RUCKUS Edge',
  },
]

const PageTitle = styled(Title)`
  && {
    margin-bottom: 24px;
  }
`

export function CreateEdge() {
  const history = useHistory()
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (values: EdgeFormValues) => {
    setSubmitting(true)
    try {
      buildCreateEdgePayload(values)
      message.success('RUCKUS Edge created successfully')
      history.push(RoutePath.EDGES)
    } catch {
      message.error('Failed to create RUCKUS Edge')
    } finally {
      setSubmitting(false)
    }
  }

  const handleCancel = () => {
    history.push(RoutePath.EDGES)
  }

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <PageTitle level={2}>Add RUCKUS Edge</PageTitle>
      <EdgeForm
        submitText="Add"
        loading={submitting}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  )
}

export default CreateEdge
