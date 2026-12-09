import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RoutePath } from '../../constants'
import { AppLayout } from './AppLayout'

describe('AppLayout', () => {
  it('renders header, sidebar navigation items, and children', () => {
    render(
      <MemoryRouter initialEntries={[RoutePath.EDGES]}>
        <AppLayout>
          <div>Page Content</div>
        </AppLayout>
      </MemoryRouter>
    )

    expect(screen.getByText('RUCKUS')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute(
      'href',
      RoutePath.DASHBOARD
    )
    expect(screen.getByRole('link', { name: 'RUCKUS Edge' })).toHaveAttribute(
      'href',
      RoutePath.EDGES
    )
    expect(screen.getByText('Page Content')).toBeInTheDocument()
  })
})
