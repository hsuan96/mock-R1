import { Redirect, Route, Switch } from 'react-router-dom'
import { EdgeRoutePath } from '../../Edge/routes'
import { CreateEdge } from './CreateEdge'
import { EdgeDetailsRoutes } from './EdgeDetails/routes'
import { EdgeList } from './EdgeList'
import { EditEdge } from './EditEdge'

// Note: Edge 模組子路由集中於此管理，App.tsx 僅負責掛載 /edges 入口
export function EdgeRoutes() {
  return (
    <Switch>
      <Route exact path={EdgeRoutePath.LIST} component={EdgeList} />
      <Route exact path={EdgeRoutePath.CREATE} component={CreateEdge} />
      <Route exact path={EdgeRoutePath.UPDATE} component={EditEdge} />
      <Route
        path={[EdgeRoutePath.DETAILS, EdgeRoutePath.DETAILS_TAB]}
        component={EdgeDetailsRoutes}
      />
      <Route>
        <Redirect to={EdgeRoutePath.LIST} />
      </Route>
    </Switch>
  )
}
