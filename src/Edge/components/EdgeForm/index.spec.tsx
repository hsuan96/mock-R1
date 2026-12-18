import { fireEvent, screen, waitFor } from '@testing-library/react'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { Venue } from '../../types'
import { EdgeForm } from './index'

describe('EdgeForm', () => {
  it('shows required validation messages when submitting empty form', async () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    renderWithStore(
      <EdgeForm onSubmit={handleSubmit} onCancel={handleCancel} />
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByText('please enter Venue')).toBeInTheDocument()
    expect(await screen.findByText('please select Cluster')).toBeInTheDocument()
    expect(
      await screen.findByText('please enter RUCKUS Edge Name')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('please enter Serial Number')
    ).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('validates 8-digit serial number format', async () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    renderWithStore(
      <EdgeForm onSubmit={handleSubmit} onCancel={handleCancel} />
    )

    fireEvent.change(screen.getByPlaceholderText('Enter 8-digit Serial Number'), {
      target: { value: '12345' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(
      await screen.findByText('Serial Number must be 8 digits')
    ).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('derives edit mode from initialValues and disables Cluster and Serial Number', async () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    renderWithStore(
      <EdgeForm
        initialValues={{
          venue: Venue.Taipei,
          clusterId: 'cluster-001',
          name: 'Ruckus Edge144',
          serialNumber: '12345678',
          description: 'Test device',
        }}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    )

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()

    const comboboxes = screen.getAllByRole('combobox')
    expect(comboboxes[1]).toBeDisabled()

    const serialInput = screen.getByPlaceholderText('Enter 8-digit Serial Number')
    expect(serialInput).toBeDisabled()
    expect(serialInput).toHaveValue('12345678')
    expect(screen.getByPlaceholderText('Enter RUCKUS Edge Name')).toHaveValue(
      'Ruckus Edge144'
    )

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        venue: Venue.Taipei,
        clusterId: 'cluster-001',
        name: 'Ruckus Edge144',
        serialNumber: '12345678',
        description: 'Test device',
      })
    })
  })

  it('calls onCancel when Cancel button is clicked', () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    renderWithStore(
      <EdgeForm onSubmit={handleSubmit} onCancel={handleCancel} />
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(handleCancel).toHaveBeenCalledTimes(1)
  })
})
