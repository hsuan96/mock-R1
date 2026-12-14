import { Button, message, Spin } from 'antd'
import { generatePath, useHistory } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeTable } from '../../../Edge/components/EdgeTable'
import {
  useDeleteEdgeMutation,
  useGetEdgeListQuery,
} from '../../../Edge/services'
import { getApiErrorMessage } from '../../../Edge/utils'
import { HeaderRow, PageTitle } from './components'

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edge',
  },
]

export function EdgeList() {
  const history = useHistory()
  const { data, isLoading } = useGetEdgeListQuery()
  const [deleteEdge, { isLoading: isDeleting }] = useDeleteEdgeMutation()

  const handleEdit = (edgeId: string) => {
    history.push(generatePath(RoutePath.EDGE_UPDATE, { edgeId }))
  }

  const handleDelete = async (edgeIds: string[]) => {
    try {
      await deleteEdge(edgeIds).unwrap()
      message.success('RUCKUS Edge deleted successfully')
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete RUCKUS Edge'))
      throw error
    }
  }

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <HeaderRow>
        <PageTitle level={2}>RUCKUS Edge</PageTitle>
        <Button
          type="primary"
          onClick={() => history.push(RoutePath.EDGE_CREATE)}
        >
          Add
        </Button>
      </HeaderRow>
      <Spin spinning={isLoading || isDeleting}>
        <EdgeTable
          dataSource={data?.list ?? []}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Spin>
    </div>
  )
}

export default EdgeList
