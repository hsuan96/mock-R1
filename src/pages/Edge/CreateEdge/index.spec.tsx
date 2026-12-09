import { render, screen } from '@testing-library/react'
import CreateEdge from './index'

describe('CreateEdge', () => {
  it('renders placeholder', () => {
    render(<CreateEdge />)
    expect(screen.getByText('CreateEdge')).toBeInTheDocument()
  })
})
