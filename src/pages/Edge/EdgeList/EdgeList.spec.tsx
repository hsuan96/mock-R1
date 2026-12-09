import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { EdgeList } from './EdgeList'

describe('EdgeList', () => {
  it('renders RUCKUS Edge heading and breadcrumb', () => {
    render(
      <MemoryRouter>
        <EdgeList />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
    expect(screen.getAllByText('RUCKUS Edge').length).toBeGreaterThanOrEqual(2)
  })
})
