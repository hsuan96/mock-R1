import { useHistory } from 'react-router-dom'
import { PageTitle, PrimaryButton } from '../../../components'
import { EdgeTable } from '../../../Edge/components'
import { EdgeRoutePath } from '../../../Edge/routes'
import { HeaderRow } from './components'

export function EdgeList() {
  const history = useHistory()

  return (
    <div>
      <HeaderRow>
        <PageTitle>RUCKUS Edge</PageTitle>
        <PrimaryButton onClick={() => history.push(EdgeRoutePath.CREATE)}>
          Add
        </PrimaryButton>
      </HeaderRow>
      <EdgeTable />
    </div>
  )
}

export default EdgeList
