import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeDetails } from '../../../Edge/components'

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edges',
    path: RoutePath.EDGES,
  },
]

export function EdgeDetailsPage() {
  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <EdgeDetails />
    </div>
  )
}

export default EdgeDetailsPage
