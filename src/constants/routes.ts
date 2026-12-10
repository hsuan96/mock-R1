export enum RoutePath {
  ROOT = '/',
  DASHBOARD = '/dashboard',
  EDGES = '/edges',
  EDGE_CREATE = '/edge/create',
  EDGE_UPDATE = '/edge/:edgeId/update',
  EDGE_DETAILS = '/edges/:edgeId/details',
  EDGE_DETAILS_TAB = '/edges/:edgeId/details/:tabName',
}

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
