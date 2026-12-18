import { Redirect, Route, Switch } from 'react-router-dom'
import { AppLayout } from './components'
import { RoutePath } from './constants'
import { EdgeRoutePath } from './Edge/routes'
import { Dashboard } from './pages/Dashboard'
import { CreateEdge } from './pages/Edge/CreateEdge'
import { EdgeDetailsPage } from './pages/Edge/EdgeDetails'
import { EdgeList } from './pages/Edge/EdgeList'
import { EditEdge } from './pages/Edge/EditEdge'

export function AppRoutes() {
  return (
    <AppLayout>
      <Switch>
        <Route exact path={RoutePath.ROOT}>
          <Redirect to={RoutePath.EDGES} />
        </Route>
        <Route exact path={RoutePath.DASHBOARD} component={Dashboard} />
        <Route exact path={EdgeRoutePath.LIST} component={EdgeList} />
        <Route exact path={EdgeRoutePath.CREATE} component={CreateEdge} />
        <Route exact path={EdgeRoutePath.UPDATE} component={EditEdge} />
        <Route
          exact
          path={[EdgeRoutePath.DETAILS, EdgeRoutePath.DETAILS_TAB]}
          component={EdgeDetailsPage}
        />
        <Route>
          <Redirect to={RoutePath.EDGES} />
        </Route>
      </Switch>
    </AppLayout>
  )
}
