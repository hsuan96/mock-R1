import { screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { RoutePath } from './constants'
import { renderWithStore } from './test-utils/renderWithStore'

describe('AppRoutes', () => {
  it('redirects root path to /edges and displays RUCKUS Edge', () => {
    renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.ROOT]}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
  })

  it('redirects /edges/:edgeId/details to default overview tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details']}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Taipei-Edge-001' })
    ).toBeInTheDocument()
  })
})
