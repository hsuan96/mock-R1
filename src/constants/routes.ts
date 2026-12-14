export enum RoutePath {
  ROOT = '/',
  DASHBOARD = '/dashboard',
  EDGES = '/edges',
  EDGE_CREATE = '/edges/create',
  EDGE_UPDATE = '/edges/:edgeId/update',
  EDGE_DETAILS = '/edges/:edgeId/details',
  EDGE_DETAILS_TAB = '/edges/:edgeId/details/:tabName',
}

// Note: tab key 不適合放在全域共用的資料夾裡
// 通常放在tab component附近
export enum EdgeDetailTabKey {
  OVERVIEW = 'overview',
  MANAGEMENT = 'management',
  CONFIGURATION = 'configuration',
}

export enum EdgeOverviewSubTabKey {
  MONITOR = 'monitor',
  PORTS = 'ports',
  LAGS = 'lags',
  SUB_INTERFACES = 'sub-interfaces',
}

export enum MenuKey {
  DASHBOARD = 'dashboard',
  EDGES = 'edges',
}
