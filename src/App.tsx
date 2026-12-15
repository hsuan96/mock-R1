import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom'
import { AppLayout } from './components'
import { RoutePath } from './constants'
import { Dashboard } from './pages/Dashboard'
import { CreateEdge } from './pages/Edge/CreateEdge'
import { EdgeDetailsPage } from './pages/Edge/EdgeDetails'
import { EdgeDetailTabKey } from './pages/Edge/EdgeDetails/constants'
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
        <Route exact path={RoutePath.EDGES} component={EdgeList} />
        <Route exact path={RoutePath.EDGE_CREATE} component={CreateEdge} />
        <Route exact path={RoutePath.EDGE_UPDATE} component={EditEdge} />

        {/* Note: 最終設計標準依照R1 */}
        <Route
          exact
          path={RoutePath.EDGE_DETAILS}
          render={({ match }) => (
            <Redirect
              to={`/edges/${match.params.edgeId}/details/${EdgeDetailTabKey.OVERVIEW}`}
            />
          )}
        />
        <Route exact path={RoutePath.EDGE_DETAILS_TAB} component={EdgeDetailsPage} />
        <Route>
          <Redirect to={RoutePath.EDGES} />
        </Route>
      </Switch>
    </AppLayout>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
