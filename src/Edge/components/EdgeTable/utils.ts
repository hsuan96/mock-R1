import { type Edge, type EdgeCluster, EdgeClusterStatus, type Venue } from '../../types'

export interface EdgeTableChildRow extends Edge {
  rowKey: string
  rowType: 'edge'
}

export interface ClusterTableRow {
  rowKey: string
  rowType: 'cluster'
  clusterId: string
  name: string
  clusterStatus: EdgeClusterStatus
  children: EdgeTableChildRow[]
}

export type EdgeTableRow = ClusterTableRow | EdgeTableChildRow

interface BuildClusterEdgeTreeParams {
  clusters: EdgeCluster[]
  edges: Edge[]
  searchText: string
  selectedVenue?: Venue
}

const groupEdgesByClusterId = (
  edges: Edge[],
  selectedVenue?: Venue
): Map<string, Edge[]> => {
  const edgesByClusterId = new Map<string, Edge[]>()

  for (const edge of edges) {
    if (selectedVenue && edge.venue !== selectedVenue) {
      continue
    }
    const existingEdges = edgesByClusterId.get(edge.clusterId)
    if (existingEdges) {
      existingEdges.push(edge)
    } else {
      edgesByClusterId.set(edge.clusterId, [edge])
    }
  }

  return edgesByClusterId
}

const getMatchingEdges = (
  clusterName: string,
  edges: Edge[],
  normalizedSearch: string
): Edge[] => {
  if (edges.length === 0 || !normalizedSearch) {
    return edges
  }

  if (clusterName.toLowerCase().includes(normalizedSearch)) {
    return edges
  }

  return edges.filter(
    (edge) =>
      edge.name.toLowerCase().includes(normalizedSearch) ||
      String(edge.serialNumber).includes(normalizedSearch)
  )
}

export const buildClusterEdgeTree = ({
  clusters,
  edges,
  searchText,
  selectedVenue,
}: BuildClusterEdgeTreeParams): ClusterTableRow[] => {
  const normalizedSearch = searchText.trim().toLowerCase()
  const edgesByClusterId = groupEdgesByClusterId(edges, selectedVenue)

  return clusters.reduce<ClusterTableRow[]>((acc, cluster) => {
    const venueMatchedEdges = edgesByClusterId.get(cluster.clusterId) ?? []
    const matchingEdges = getMatchingEdges(
      cluster.name,
      venueMatchedEdges,
      normalizedSearch
    )

    if (matchingEdges.length === 0) {
      return acc
    }

    acc.push({
      rowKey: `cluster:${cluster.clusterId}`,
      rowType: 'cluster',
      clusterId: cluster.clusterId,
      name: cluster.name,
      clusterStatus: cluster.status,
      children: matchingEdges.map((edge) => ({
        ...edge,
        rowKey: `edge:${edge.edgeId}`,
        rowType: 'edge',
      })),
    })

    return acc
  }, [])
}
