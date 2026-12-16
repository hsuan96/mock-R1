import { useHistory } from 'react-router-dom'
import { EdgeTable } from '../../../Edge/components'
import { EdgeRoutePath } from '../../../Edge/routes'
import { AddButton, HeaderRow, PageTitle } from './components'

export function EdgeList() {
  const history = useHistory()

  return (
    <div>
      <HeaderRow>
        <PageTitle level={2}>RUCKUS Edge</PageTitle>
        <AddButton
          type="primary"
          onClick={() => history.push(EdgeRoutePath.CREATE)}
        >
          Add
        </AddButton>
      </HeaderRow>
      <EdgeTable />
    </div>
  )
}

export default EdgeList
