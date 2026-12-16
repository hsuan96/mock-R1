import { useMemo } from 'react'
import { Button, message, Result, Spin } from 'antd'
import { useHistory, useParams } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeForm } from '../../../Edge/components'
import { EdgeRoutePath } from '../../../Edge/routes'
import {
  useGetEdgeQuery,
  useUpdateEdgeMutation,
} from '../../../Edge/services'
import { type EdgeFormValues } from '../../../Edge/types'
import { getApiErrorMessage } from '../../../Edge/utils'
import { PageTitle } from './components'
import { buildEdgeFormValues, buildUpdateEdgePayload } from './utils'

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
    key: EdgeRoutePath.UPDATE,
    label: 'Edit RUCKUS Edge',
  },
]

export function EditEdge() {
  const history = useHistory()
  const { edgeId } = useParams<EditEdgeParams>()
  const { data: edge, isLoading, isError } = useGetEdgeQuery(edgeId, {
    skip: !edgeId,
  })
  const [updateEdge, { isLoading: isUpdating }] = useUpdateEdgeMutation()

  const formInitialValues = useMemo(
    () => (edge ? buildEdgeFormValues(edge) : undefined),
    [edge]
  )

  const handleBackToList = () => {
    history.push(RoutePath.EDGES)
  }

  const handleSubmit = async (values: EdgeFormValues) => {
    if (!edge) {
      return
    }
    try {
      const payload = buildUpdateEdgePayload(edge, values)
      await updateEdge(payload).unwrap()
      message.success('RUCKUS Edge updated successfully')
      history.push(RoutePath.EDGES)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to update RUCKUS Edge'))
      throw error
    }
  }

  const renderContent = () => {
    if (isLoading) {
      return <Spin />
    }

    if (isError || !edge) {
      return (
        <Result
          status="404"
          title="Edge not found"
          extra={
            <Button type="primary" onClick={handleBackToList}>
              Back to RUCKUS Edges
            </Button>
          }
        />
      )
    }

    return (
      <Spin spinning={isUpdating}>
        <EdgeForm
          initialValues={formInitialValues}
          onSubmit={handleSubmit}
          onCancel={handleBackToList}
        />
      </Spin>
    )
  }

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <PageTitle level={2}>Edit RUCKUS Edge</PageTitle>
      {renderContent()}
    </div>
  )
}

export default EditEdge
