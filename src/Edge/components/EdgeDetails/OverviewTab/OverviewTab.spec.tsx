import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { OverviewTab } from './OverviewTab'

describe('OverviewTab', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders hardcoded metrics and defaults sub-tab to LAGs', () => {
    render(<OverviewTab edgeId="edge-001" />)

    expect(screen.getByText('No active alarms')).toBeInTheDocument()
    expect(screen.getByText('Storage Usage')).toBeInTheDocument()
    expect(screen.getByText('Memory Usage')).toBeInTheDocument()
    expect(screen.getByText('CPU Usage')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add LAG' })).toBeInTheDocument()
    expect(screen.getByText('LAG2')).toBeInTheDocument()
  })

  it('shows Coming Soon... on non-LAG sub-tabs', () => {
    render(<OverviewTab edgeId="edge-001" />)

    fireEvent.click(screen.getByRole('tab', { name: 'Monitor' }))
    expect(screen.getByText('Coming Soon...')).toBeInTheDocument()
  })

  it('creates a new LAG via Add LAG drawer and updates table', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    render(<OverviewTab edgeId="edge-001" />)

    fireEvent.click(screen.getByRole('button', { name: 'Add LAG' }))
    expect(
      screen.getByRole('dialog')
    ).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'LAG3' },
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
      expect(screen.getByText('LAG3')).toBeInTheDocument()
    })
  })

  it('edits an existing LAG via Edit button in action bar', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    render(<OverviewTab edgeId="edge-001" />)

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))

    expect(screen.getByText('Edit LAG')).toBeInTheDocument()
    fireEvent.change(screen.getByPlaceholderText('Enter LAG Name'), {
      target: { value: 'LAG2-Edited' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith('LAG updated successfully')
      expect(screen.getByText('LAG2-Edited')).toBeInTheDocument()
    })
  })

  it('deletes selected LAG after confirmation', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    render(<OverviewTab edgeId="edge-001" />)

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    const modalDeleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(modalDeleteButtons[modalDeleteButtons.length - 1])

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith('LAG deleted successfully')
      expect(screen.queryByText('LAG2')).not.toBeInTheDocument()
    })
  })
})
