import { generatePath } from 'react-router-dom'

// Note: Edge 子路由與 Path Builder 集中於 Edge 領域層，避免 pages 與 Edge 元件循環依賴
export enum EdgeRoutePath {
  LIST = '/edges',
  CREATE = '/edges/create',
  UPDATE = '/edges/:edgeId/update',
  DETAILS = '/edges/:edgeId/details',
  DETAILS_TAB = '/edges/:edgeId/details/:tabName',
}

export const getEdgeUpdatePath = (edgeId: string): string =>
  generatePath(EdgeRoutePath.UPDATE, { edgeId })

export const getEdgeDetailsPath = (edgeId: string, tabName?: string): string => {
  if (tabName) {
    return generatePath(EdgeRoutePath.DETAILS_TAB, { edgeId, tabName })
  }
  return generatePath(EdgeRoutePath.DETAILS, { edgeId })
}
