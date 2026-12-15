import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeLagTable } from './index'

describe('EdgeLagTable', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders LAG columns and loads rows from edgeApi', async () => {
    renderWithStore(<EdgeLagTable edgeId="edge-001" />)

    expect(screen.getByText('LAG Name')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Port Type')).toBeInTheDocument()
    expect(screen.getByText('Interface MAC')).toBeInTheDocument()
    expect(screen.getByText('IP Address')).toBeInTheDocument()

    expect(await screen.findByText('WAN-LAG-01')).toBeInTheDocument()
    expect(screen.getByText('00:1A:2B:3C:4D:01')).toBeInTheDocument()
  })

  it('creates a new LAG via Add LAG drawer and updates table', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(<EdgeLagTable edgeId="edge-001" />)
    expect(await screen.findByText('WAN-LAG-01')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Add LAG' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'LAG-NEW' },
    })

    const comboboxes = screen.getAllByRole('combobox')
    fireEvent.mouseDown(comboboxes[0])
    fireEvent.click(screen.getByTitle('WAN'))

    fireEvent.change(screen.getByPlaceholderText('e.g. 80:bc:37:22:7b:c1'), {
      target: { value: '80:bc:37:22:7b:c9' },
    })
    fireEvent.change(screen.getByPlaceholderText('e.g. 192.168.151.160/24'), {
      target: { value: '10.10.10.1/24' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith('LAG created successfully')
      expect(screen.getByText('LAG-NEW')).toBeInTheDocument()
    })
  })

  it('edits an existing LAG via Edit button in action bar', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(<EdgeLagTable edgeId="edge-001" />)
    expect(await screen.findByText('WAN-LAG-01')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))

    expect(screen.getByText('Edit LAG')).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'WAN-LAG-01-Edited' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith('LAG updated successfully')
      expect(screen.getByText('WAN-LAG-01-Edited')).toBeInTheDocument()
    })
  })

  it('closes modal on Cancel and deletes selected LAG on Confirm', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(<EdgeLagTable edgeId="edge-001" />)
    expect(await screen.findByText('LAN-LAG-01')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[2])
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
    expect(screen.getByText('LAN-LAG-01')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith('LAG deleted successfully')
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
      expect(screen.queryByText('LAN-LAG-01')).not.toBeInTheDocument()
    })
  })
})
