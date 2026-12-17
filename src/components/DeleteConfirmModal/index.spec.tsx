import { fireEvent, render, screen } from '@testing-library/react'
import { DeleteConfirmModal } from './index'

describe('DeleteConfirmModal', () => {
  it('renders confirmation message and triggers confirm or cancel callbacks', () => {
    const handleConfirm = jest.fn()
    const handleCancel = jest.fn()

    render(
      <DeleteConfirmModal
        isVisible
        itemLabel="edges"
        itemNames={['Taipei-Edge-001', 'Taichung-Edge-001']}
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    )

    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Are you sure you want to delete the selected edges (Taipei-Edge-001, Taichung-Edge-001)?'
      )
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(handleCancel).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(handleConfirm).toHaveBeenCalledTimes(1)
  })
})
