import { message, Typography } from 'antd'
import { useHistory } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeForm } from '../../../Edge/components/EdgeForm'
import { useCreateEdgeMutation } from '../../../Edge/services'
import { type EdgeFormValues } from '../../../Edge/types'
import { getApiErrorMessage } from '../../../Edge/utils'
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
  const [createEdge, { isLoading }] = useCreateEdgeMutation()

  const handleSubmit = async (values: EdgeFormValues) => {
    try {
      const payload = buildCreateEdgePayload(values)
      await createEdge(payload).unwrap()
      message.success('RUCKUS Edge created successfully')
      history.push(RoutePath.EDGES)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to create RUCKUS Edge'))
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
        loading={isLoading}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  )
}

export default CreateEdge
