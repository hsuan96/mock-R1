import {
  type Edge,
  type EdgeCluster,
  EdgeClusterStatus,
  EdgeStatus,
  Venue,
} from '../../types'
import { buildClusterEdgeTree } from './utils'

const MOCK_CLUSTERS: EdgeCluster[] = [
  {
    clusterId: 'cluster-1',
    name: 'Alpha-Cluster',
    status: EdgeClusterStatus.SINGLE_NODE,
  },
  {
    clusterId: 'cluster-2',
    name: 'Beta-Cluster',
    status: EdgeClusterStatus.READY,
  },
  {
    clusterId: 'cluster-empty',
    name: 'Empty-Cluster',
    status: EdgeClusterStatus.DISCONNECTED,
  },
]

const MOCK_EDGES: Edge[] = [
  {
    edgeId: 'edge-1',
    clusterId: 'cluster-1',
    venue: Venue.Taipei,
    name: 'Taipei-Node-01',
    serialNumber: 10000001,
    description: '',
    status: EdgeStatus.UP,
    model: 'E144',
    ip: '192.0.2.1',
  },
  {
    edgeId: 'edge-2',
    clusterId: 'cluster-2',
    venue: Venue.Taichung,
    name: 'Taichung-Node-01',
    serialNumber: 10000002,
    description: '',
    status: EdgeStatus.DOWN,
    model: 'E114',
    ip: '198.51.100.2',
  },
  {
    edgeId: 'edge-3',
    clusterId: 'cluster-2',
    venue: Venue.Taipei,
    name: 'Taipei-Node-02',
    serialNumber: 10000003,
    description: '',
    status: EdgeStatus.UP,
    model: 'E144',
    ip: '192.0.2.3',
  },
]

describe('buildClusterEdgeTree', () => {
  it('groups edges by cluster and hides clusters without edges', () => {
    const tree = buildClusterEdgeTree({
      clusters: MOCK_CLUSTERS,
      edges: MOCK_EDGES,
      searchText: '',
    })

    expect(tree).toHaveLength(2)
    expect(tree[0].rowKey).toBe('cluster:cluster-1')
    expect(tree[0].children).toHaveLength(1)
    expect(tree[1].rowKey).toBe('cluster:cluster-2')
    expect(tree[1].children).toHaveLength(2)
  })

  it('matches cluster name and filters children by selectedVenue', () => {
    const tree = buildClusterEdgeTree({
      clusters: MOCK_CLUSTERS,
      edges: MOCK_EDGES,
      searchText: 'Beta',
      selectedVenue: Venue.Taipei,
    })

    expect(tree).toHaveLength(1)
    expect(tree[0].name).toBe('Beta-Cluster')
    expect(tree[0].children.map((edge) => edge.name)).toEqual([
      'Taipei-Node-02',
    ])
  })

  it('hides cluster when cluster name matches search but has no edges in selectedVenue', () => {
    const tree = buildClusterEdgeTree({
      clusters: MOCK_CLUSTERS,
      edges: MOCK_EDGES,
      searchText: 'Alpha',
      selectedVenue: Venue.Taichung,
    })

    expect(tree).toEqual([])
  })

  it('filters edges by name or serialNumber case-insensitively', () => {
    const bySerial = buildClusterEdgeTree({
      clusters: MOCK_CLUSTERS,
      edges: MOCK_EDGES,
      searchText: '10000002',
    })
    expect(bySerial).toHaveLength(1)
    expect(bySerial[0].children.map((edge) => edge.name)).toEqual([
      'Taichung-Node-01',
    ])

    const byName = buildClusterEdgeTree({
      clusters: MOCK_CLUSTERS,
      edges: MOCK_EDGES,
      searchText: '  taipei-node  ',
    })
    expect(byName).toHaveLength(2)
    expect(byName[0].children.map((edge) => edge.name)).toEqual([
      'Taipei-Node-01',
    ])
    expect(byName[1].children.map((edge) => edge.name)).toEqual([
      'Taipei-Node-02',
    ])
  })
})
