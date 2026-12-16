import { Venue } from '../../../Edge/types'
import { buildCreateEdgePayload } from './utils'

describe('buildCreateEdgePayload', () => {
  it('builds Edge creation payload with trimmed strings, numeric serialNumber, and random model/ip', () => {
    const payload = buildCreateEdgePayload({
      venue: Venue.Taipei,
      clusterId: 'cluster-001',
      name: '  Ruckus Edge144  ',
      serialNumber: '12345678',
      description: '  Test device  ',
    })

    expect(payload).toMatchObject({
      venue: Venue.Taipei,
      clusterId: 'cluster-001',
      name: 'Ruckus Edge144',
      serialNumber: 12345678,
      description: 'Test device',
    })
    expect(['E144', 'E114']).toContain(payload.model)
    expect(payload.ip).toMatch(/^192\.168\.\d{1,3}\.\d{1,3}$/)
  })

  it('defaults description to empty string', () => {
    const payload = buildCreateEdgePayload({
      venue: Venue.Taichung,
      clusterId: 'cluster-002',
      name: 'Edge-TC',
      serialNumber: '87654321',
    })

    expect(payload).toMatchObject({
      venue: Venue.Taichung,
      clusterId: 'cluster-002',
      name: 'Edge-TC',
      serialNumber: 87654321,
      description: '',
    })
  })
})
