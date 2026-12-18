import { Venue } from '../../../Edge/types'
import { buildUpdateEdgePayload } from './utils'

describe('buildUpdateEdgePayload', () => {
  it('builds Edge update payload preserving existing clusterId, model, and ip', () => {
    const payload = buildUpdateEdgePayload(
      {
        edgeId: 'edge-001',
        clusterId: 'cluster-001',
        model: 'E144',
        ip: '192.0.2.1',
      },
      {
        venue: Venue.Taipei,
        clusterId: 'cluster-001',
        name: '  Taipei-Edge-Updated  ',
        serialNumber: '10000001',
        description: '  Updated description  ',
      }
    )

    expect(payload).toEqual({
      edgeId: 'edge-001',
      clusterId: 'cluster-001',
      venue: Venue.Taipei,
      name: 'Taipei-Edge-Updated',
      serialNumber: 10000001,
      description: 'Updated description',
      model: 'E144',
      ip: '192.0.2.1',
    })
  })
})
