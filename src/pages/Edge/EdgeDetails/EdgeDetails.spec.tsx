import { fireEvent, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeDetailsPage } from './EdgeDetails'

describe('EdgeDetailsPage', () => {
  it('loads edge data via edgeApi and renders OverviewTab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/overview']}>
        <Route
          exact
          path={RoutePath.EDGE_DETAILS_TAB}
          component={EdgeDetailsPage}
        />
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Taipei-Edge-001' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Last 24 Hours' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Configure' })
    ).toBeInTheDocument()
    expect(await screen.findByText('WAN-LAG-02')).toBeInTheDocument()
  })

  it('shows Coming Soon... when switching to Management tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/overview']}>
        <Route
          exact
          path={RoutePath.EDGE_DETAILS_TAB}
          component={EdgeDetailsPage}
        />
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Taipei-Edge-001' })
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: 'Management' }))
    expect(screen.getByText('Coming Soon...')).toBeInTheDocument()
  })

  it('shows 404 result when edge is not found', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/non-existent/details/overview']}>
        <Route
          exact
          path={RoutePath.EDGE_DETAILS_TAB}
          component={EdgeDetailsPage}
        />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge not found')).toBeInTheDocument()
  })
})
