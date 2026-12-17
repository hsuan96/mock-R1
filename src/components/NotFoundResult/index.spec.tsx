import { fireEvent, render, screen } from '@testing-library/react'
import { NotFoundResult } from './index'

describe('NotFoundResult', () => {
  it('renders 404 title and calls onBack when action button is clicked', () => {
    const handleBack = jest.fn()

    render(
      <NotFoundResult
        title="Edge not found"
        backText="Back to RUCKUS Edges"
        onBack={handleBack}
      />
    )

    expect(screen.getByText('Edge not found')).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Back to RUCKUS Edges' })
    )
    expect(handleBack).toHaveBeenCalledTimes(1)
  })
})
