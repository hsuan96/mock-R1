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

export const buildClusterEdgeTree = ({
  clusters,
  edges,
  searchText,
  selectedVenue,
}: BuildClusterEdgeTreeParams): ClusterTableRow[] => {
  const normalizedSearch = searchText.trim().toLowerCase()

  return clusters.reduce<ClusterTableRow[]>((acc, cluster) => {
    const clusterEdges = edges.filter(
      (edge) => edge.clusterId === cluster.clusterId
    )
    const venueMatchedEdges = selectedVenue
      ? clusterEdges.filter((edge) => edge.venue === selectedVenue)
      : clusterEdges

    const clusterNameMatches =
      Boolean(normalizedSearch) &&
      cluster.name.toLowerCase().includes(normalizedSearch)

    const matchingEdges = normalizedSearch
      ? clusterNameMatches
        ? venueMatchedEdges
        : venueMatchedEdges.filter(
            (edge) =>
              edge.name.toLowerCase().includes(normalizedSearch) ||
              String(edge.serialNumber).includes(normalizedSearch)
          )
      : venueMatchedEdges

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
