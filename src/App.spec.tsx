import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { RoutePath } from './constants'

describe('AppRoutes', () => {
  it('redirects root path to /edges and displays RUCKUS Edge', () => {
    render(
      <MemoryRouter initialEntries={[RoutePath.ROOT]}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
  })

  it('redirects /edges/:edgeId/details to default tab', () => {
    render(
      <MemoryRouter initialEntries={['/edges/edge-1/details']}>
        <AppRoutes />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Edge Details' })
    ).toBeInTheDocument()
  })
})
