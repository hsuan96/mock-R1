import { fireEvent, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeRoutePath } from '../../routes'
import { EdgeStatus, type Edge, Venue } from '../../types'
import { EdgeDetailContext } from './EdgeDetailContext'
import { EdgeDetails } from './index'

const MOCK_EDGE: Edge = {
  edgeId: 'edge-001',
  venue: Venue.Taipei,
  name: 'Taipei-Edge-001',
  serialNumber: 10000001,
  description: 'Main office edge device',
  status: EdgeStatus.UP,
}

describe('EdgeDetails', () => {
  it('renders tabs and switches to Management tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/overview']}>
        <Route exact path={EdgeRoutePath.DETAILS_TAB}>
          <EdgeDetailContext.Provider value={MOCK_EDGE}>
            <EdgeDetails />
          </EdgeDetailContext.Provider>
        </Route>
      </MemoryRouter>
    )

    expect(await screen.findByText('WAN-LAG-02')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: 'Management' }))
    expect(screen.getByText('Coming Soon...')).toBeInTheDocument()
  })

  it('redirects invalid tabName to overview tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/invalid-tab']}>
        <Route exact path={EdgeRoutePath.DETAILS_TAB}>
          <EdgeDetailContext.Provider value={MOCK_EDGE}>
            <EdgeDetails />
          </EdgeDetailContext.Provider>
        </Route>
      </MemoryRouter>
    )

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(await screen.findByText('WAN-LAG-02')).toBeInTheDocument()
  })
})
