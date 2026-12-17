import { Redirect, Route, Switch } from 'react-router-dom'
import { EdgeDetailTabKey } from '../../../Edge/components/EdgeDetails/constants'
import { EdgeRoutePath, getEdgeDetailsPath } from '../../../Edge/routes'
import { EdgeDetailsPage } from './index'

// Note: EdgeDetails 子路由與預設 Tab 重導向收斂於此，避免外層依賴 EdgeDetailTabKey
export function EdgeDetailsRoutes() {
  return (
    <Switch>
      <Route
        exact
        path={EdgeRoutePath.DETAILS}
        render={({ match }) => (
          <Redirect
            to={getEdgeDetailsPath(
              match.params.edgeId,
              EdgeDetailTabKey.OVERVIEW
            )}
          />
        )}
      />
      <Route
        exact
        path={EdgeRoutePath.DETAILS_TAB}
        component={EdgeDetailsPage}
      />
    </Switch>
  )
}
