import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RoutePath } from '../../constants'
import { PageBreadcrumb } from './index'

describe('PageBreadcrumb', () => {
  it('renders breadcrumb items with links when path is provided', () => {
    const items = [
      { key: RoutePath.EDGES, label: 'RUCKUS Edge', path: RoutePath.EDGES },
      { key: '/edges/create', label: 'Create Edge' },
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

  it('renders nothing when items is empty', () => {
    const { container } = render(
      <MemoryRouter>
        <PageBreadcrumb items={[]} />
      </MemoryRouter>
    )

    expect(container).toBeEmptyDOMElement()
  })
})
