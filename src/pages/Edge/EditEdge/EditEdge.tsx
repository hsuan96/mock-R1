import { Button, message, Result, Spin, Typography } from 'antd'
import { useHistory, useParams } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeForm } from '../../../Edge/components/EdgeForm'
import {
  useGetEdgeQuery,
  useUpdateEdgeMutation,
} from '../../../Edge/services'
import { type EdgeFormValues } from '../../../Edge/types'
import { getApiErrorMessage } from '../../../Edge/utils'
import { buildUpdateEdgePayload } from './utils'

const { Title } = Typography

interface EditEdgeParams {
  edgeId: string
}

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
  {
    key: RoutePath.EDGE_UPDATE,
    label: 'Edit RUCKUS Edge',
  },
]

const PageTitle = styled(Title)`
  && {
    margin-bottom: 24px;
  }
`

export function EditEdge() {
  const history = useHistory()
  const { edgeId } = useParams<EditEdgeParams>()
  const { data: edge, isLoading, isError } = useGetEdgeQuery(edgeId, {
    skip: !edgeId,
  })
  const [updateEdge, { isLoading: isUpdating }] = useUpdateEdgeMutation()

  const handleCancel = () => {
    history.push(RoutePath.EDGES)
  }

  const handleSubmit = async (values: EdgeFormValues) => {
    try {
      const payload = buildUpdateEdgePayload(edgeId, values)
      await updateEdge(payload).unwrap()
      message.success('RUCKUS Edge updated successfully')
      history.push(RoutePath.EDGES)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to update RUCKUS Edge'))
    }
  }

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <PageTitle level={2}>Edit RUCKUS Edge</PageTitle>
      {isLoading ? (
        <Spin />
      ) : isError || !edge ? (
        <Result
          status="404"
          title="Edge not found"
          extra={
            <Button type="primary" onClick={handleCancel}>
              Back to RUCKUS Edges
            </Button>
          }
        />
      ) : (
        <EdgeForm
          isEdit
          submitText="Save"
          initialValues={edge}
          loading={isUpdating}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      )}
    </div>
  )
}

export default EditEdge
