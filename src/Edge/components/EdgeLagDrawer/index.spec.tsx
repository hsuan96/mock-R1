import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { type EdgeLagFormValues, EdgeLagStatus, EdgePortType } from '../../types'
import { EdgeLagDrawer } from './index'

const MOCK_LAG: Partial<EdgeLagFormValues> = {
  name: 'LAG2',
  description: 'Primary uplink LAG',
  portType: EdgePortType.LAN,
  status: EdgeLagStatus.UP,
  macAddress: '80:bc:37:22:7b:c1',
  ipAddress: '192.168.151.160/24',
}

describe('EdgeLagDrawer', () => {
  it('shows validation errors for required fields and invalid MAC/IP format', async () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    render(
      <EdgeLagDrawer
        isVisible
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    )

    expect(screen.getByText('Add LAG')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('please enter LAG Name')).toBeInTheDocument()
    expect(
      await screen.findByText('please select Port Type')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('please enter Interface MAC')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('please enter IP Address')
    ).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('e.g. 80:bc:37:22:7b:c1'), {
      target: { value: 'invalid-mac' },
    })
    fireEvent.change(screen.getByPlaceholderText('e.g. 192.168.151.160/24'), {
      target: { value: '999.999.999.999' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(
      await screen.findByText(
        'Invalid MAC address format (e.g. 80:bc:37:22:7b:c1)'
      )
    ).toBeInTheDocument()
    expect(
      await screen.findByText(
        'Invalid IP address format (e.g. 192.168.151.160/24)'
      )
    ).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('prefills initialValues and disables Status in edit mode', async () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    render(
      <EdgeLagDrawer
        isVisible
        initialValues={MOCK_LAG}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    )

    expect(screen.getByText('Edit LAG')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Enter LAG Name')).toHaveValue('LAG2')
    expect(screen.getByPlaceholderText('e.g. 80:bc:37:22:7b:c1')).toHaveValue(
      '80:bc:37:22:7b:c1'
    )

    const comboboxes = screen.getAllByRole('combobox')
    expect(comboboxes[1]).toBeDisabled()

    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'LAG2-Updated' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        name: 'LAG2-Updated',
        description: 'Primary uplink LAG',
        portType: EdgePortType.LAN,
        status: EdgeLagStatus.UP,
        macAddress: '80:bc:37:22:7b:c1',
        ipAddress: '192.168.151.160/24',
      })
    })
  })

  it('calls onCancel when Cancel is clicked', () => {
    const handleSubmit = jest.fn()
    const handleCancel = jest.fn()

    render(
      <EdgeLagDrawer
        isVisible
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(handleCancel).toHaveBeenCalledTimes(1)
  })

  it('preserves form values when onSubmit rejects', async () => {
    const handleSubmit = jest.fn().mockRejectedValue(new Error('Save failed'))
    const handleCancel = jest.fn()

    render(
      <EdgeLagDrawer
        isVisible
        initialValues={MOCK_LAG}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    )

    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'LAG2-Retry' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledTimes(1)
    })
    expect(screen.getByPlaceholderText('Enter LAG Name')).toHaveValue(
      'LAG2-Retry'
    )
  })
})
