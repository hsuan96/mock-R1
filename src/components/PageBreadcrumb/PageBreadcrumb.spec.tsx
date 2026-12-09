import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RoutePath } from '../../constants'
import { PageBreadcrumb } from './PageBreadcrumb'

describe('PageBreadcrumb', () => {
  it('renders breadcrumb items with links when path is provided', () => {
    const items = [
      { key: RoutePath.EDGES, label: 'RUCKUS Edge', path: RoutePath.EDGES },
      { key: RoutePath.EDGE_CREATE, label: 'Create Edge' },
    ]

    render(
      <MemoryRouter>
        <PageBreadcrumb items={items} />
      </MemoryRouter>
    )

    const edgeLink = screen.getByRole('link', { name: 'RUCKUS Edge' })
    expect(edgeLink).toHaveAttribute('href', RoutePath.EDGES)
    expect(screen.getByText('Create Edge')).toBeInTheDocument()
  })
})
