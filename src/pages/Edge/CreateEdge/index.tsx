import { message, Spin } from 'antd'
import { useHistory } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeForm } from '../../../Edge/components'
import { EdgeRoutePath } from '../../../Edge/routes'
import { useCreateEdgeMutation } from '../../../Edge/services'
import { type EdgeFormValues } from '../../../Edge/types'
import { getApiErrorMessage } from '../../../Edge/utils'
import { PageTitle } from './components'
import { buildCreateEdgePayload } from './utils'

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
  {
    key: EdgeRoutePath.CREATE,
    label: 'Add RUCKUS Edge',
  },
]

export function CreateEdge() {
  const history = useHistory()
  const [createEdge, { isLoading }] = useCreateEdgeMutation()

  const handleSubmit = async (values: EdgeFormValues) => {
    try {
      const payload = buildCreateEdgePayload(values)
      await createEdge(payload).unwrap()
      message.success('RUCKUS Edge created successfully')
      history.push(RoutePath.EDGES)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to create RUCKUS Edge'))
      throw error
    }
  }

  const handleCancel = () => {
    history.push(RoutePath.EDGES)
  }

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <PageTitle level={2}>Add RUCKUS Edge</PageTitle>
      <Spin spinning={isLoading}>
        <EdgeForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </Spin>
    </div>
  )
}

export default CreateEdge
