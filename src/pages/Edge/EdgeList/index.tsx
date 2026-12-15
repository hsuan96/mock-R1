import { Button } from 'antd'
import { useHistory } from 'react-router-dom'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeTable } from '../../../Edge/components/EdgeTable'
import { HeaderRow, PageTitle } from './components'

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edge',
  },
]

export function EdgeList() {
  const history = useHistory()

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
      <EdgeTable />
    </div>
  )
}

export default EdgeList
