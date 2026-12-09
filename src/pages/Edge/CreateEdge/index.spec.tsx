import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import CreateEdge from './index'

describe('CreateEdge', () => {
  it('renders Create Edge heading', () => {
    render(
      <MemoryRouter>
        <CreateEdge />
      </MemoryRouter>
    )
    expect(
      screen.getByRole('heading', { name: 'Create Edge' })
    ).toBeInTheDocument()
  })
})
