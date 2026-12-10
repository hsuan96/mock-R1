import { EdgeStatus, Venue } from '../../../Edge/types'
import { buildCreateEdgePayload } from './utils'

// Note: [convention] 通常是會把 function name放進describe
// until test file 常常會看到一個function一個describe
// 或是多個相關的放進同一個describe
describe('CreateEdge utils', () => {
  it('builds Edge creation payload with trimmed strings and numeric serialNumber', () => {
    const payload = buildCreateEdgePayload({
      venue: Venue.Taipei,
      cluster: '  Cluster-01  ',
      name: '  Ruckus Edge144  ',
      serialNumber: '12345678',
      description: '  Test device  ',
    })

    expect(payload).toEqual({
      venue: Venue.Taipei,
      cluster: 'Cluster-01',
      name: 'Ruckus Edge144',
      serialNumber: 12345678,
      description: 'Test device',
      status: EdgeStatus.UNKNOWN,
    })
  })

  it('omits cluster when blank and defaults description to empty string', () => {
    const payload = buildCreateEdgePayload({
      venue: Venue.Taichung,
      cluster: '   ',
      name: 'Edge-TC',
      serialNumber: '87654321',
    })

    expect(payload).toEqual({
      venue: Venue.Taichung,
      name: 'Edge-TC',
      serialNumber: 87654321,
      description: '',
      status: EdgeStatus.UNKNOWN,
    })
  })
})
