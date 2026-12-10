import { Venue } from '../../../Edge/types'
import { buildUpdateEdgePayload } from './utils'

describe('buildUpdateEdgePayload', () => {
  it('builds Edge update payload with edgeId and numeric serialNumber', () => {
    const payload = buildUpdateEdgePayload('edge-001', {
      venue: Venue.Taipei,
      cluster: '  Cluster-Updated  ',
      name: '  Taipei-Edge-Updated  ',
      serialNumber: '10000001',
      description: '  Updated description  ',
    })

    expect(payload).toEqual({
      edgeId: 'edge-001',
      venue: Venue.Taipei,
      cluster: 'Cluster-Updated',
      name: 'Taipei-Edge-Updated',
      serialNumber: 10000001,
      description: 'Updated description',
    })
  })
})
