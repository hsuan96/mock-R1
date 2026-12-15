import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom'
import { AppLayout } from './components'
import { RoutePath } from './constants'
import { Dashboard } from './pages/Dashboard'
import { EdgeRoutes } from './pages/Edge/routes'

export function AppRoutes() {
  return (
    <AppLayout>
      <Switch>
        <Route exact path={RoutePath.ROOT}>
          <Redirect to={RoutePath.EDGES} />
        </Route>
        <Route exact path={RoutePath.DASHBOARD} component={Dashboard} />

        {/* Note: 最終設計標準依照R1 */}
        <Route path={RoutePath.EDGES} component={EdgeRoutes} />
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
