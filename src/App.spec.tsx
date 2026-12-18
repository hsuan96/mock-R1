import { screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RoutePath } from './constants'
import { EdgeRoutePath } from './Edge/routes'
import { AppRoutes } from './routes'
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

  it('renders Dashboard, CreateEdge, EditEdge, and redirects unknown paths to /edges', async () => {
    const { unmount } = renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.DASHBOARD]}>
        <AppRoutes />
      </MemoryRouter>
    )
    expect(
      screen.getByRole('heading', { name: 'Dashboard' })
    ).toBeInTheDocument()
    unmount()

    const { unmount: unmountCreate } = renderWithStore(
      <MemoryRouter initialEntries={[EdgeRoutePath.CREATE]}>
        <AppRoutes />
      </MemoryRouter>
    )
    expect(
      screen.getByRole('heading', { name: 'Add RUCKUS Edge' })
    ).toBeInTheDocument()
    unmountCreate()

    const { unmount: unmountEdit } = renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/update']}>
        <AppRoutes />
      </MemoryRouter>
    )
    expect(
      await screen.findByRole('heading', { name: 'Edit RUCKUS Edge' })
    ).toBeInTheDocument()
    unmountEdit()

    renderWithStore(
      <MemoryRouter initialEntries={['/unknown-route']}>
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
