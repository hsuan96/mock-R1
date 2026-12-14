import { Button, message, Spin } from 'antd'
import { useHistory } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeTable } from '../../../Edge/components/EdgeTable'
import {
  useDeleteEdgeMutation,
  useGetEdgeListQuery,
} from '../../../Edge/services'
import { type Edge } from '../../../Edge/types'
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

  const handleDelete = async (records: Edge[]) => {
    try {
      const ids = records.map((item) => item.edgeId)
      await deleteEdge(ids).unwrap()
      message.success('RUCKUS Edge deleted successfully')
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete RUCKUS Edge'))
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
        <EdgeTable dataSource={data?.list ?? []} onDelete={handleDelete} />
      </Spin>
    </div>
  )
}

export default EdgeList
