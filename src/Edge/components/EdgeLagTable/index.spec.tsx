import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { type EdgeLag, EdgeLagStatus, EdgePortType } from '../../types'
import { EdgeLagTable } from './index'

const MOCK_LAGS: EdgeLag[] = [
  {
    edgeId: 'edge-001',
    lagId: 'lag-1',
    name: 'LAG1',
    description: 'Uplink 1',
    portType: EdgePortType.WAN,
    status: EdgeLagStatus.UP,
    macAddress: '80:bc:37:22:7b:c1',
    ipAddress: '192.168.151.160/24',
  },
  {
    edgeId: 'edge-001',
    lagId: 'lag-2',
    name: 'LAG2',
    description: 'Downlink 1',
    portType: EdgePortType.LAN,
    status: EdgeLagStatus.DOWN,
    macAddress: '80:bc:37:22:7b:c2',
    ipAddress: '10.0.0.1/24',
  },
]

describe('EdgeLagTable', () => {
  it('renders LAG columns and rows', () => {
    render(<EdgeLagTable dataSource={MOCK_LAGS} />)

    expect(screen.getByText('LAG Name')).toBeInTheDocument()
    expect(screen.getByText('Description')).toBeInTheDocument()
    expect(screen.getByText('Status')).toBeInTheDocument()
    expect(screen.getByText('Port Type')).toBeInTheDocument()
    expect(screen.getByText('Interface MAC')).toBeInTheDocument()
    expect(screen.getByText('IP Address')).toBeInTheDocument()

    expect(screen.getByText('LAG1')).toBeInTheDocument()
    expect(screen.getByText('WAN')).toBeInTheDocument()
    expect(screen.getByText('80:bc:37:22:7b:c1')).toBeInTheDocument()
  })

  it('shows Edit and Delete when one row is selected', () => {
    const handleEdit = jest.fn()
    render(<EdgeLagTable dataSource={MOCK_LAGS} onEdit={handleEdit} />)

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    const editButton = screen.getByRole('button', { name: 'Edit' })
    expect(editButton).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()

    fireEvent.click(editButton)
    expect(handleEdit).toHaveBeenCalledWith(MOCK_LAGS[0])
  })

  it('closes modal on Cancel and calls onDelete on Confirm', async () => {
    const handleDelete = jest.fn().mockResolvedValue(undefined)
    render(<EdgeLagTable dataSource={MOCK_LAGS} onDelete={handleDelete} />)

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])

    expect(screen.getByText('2 selected')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Edit' })
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
    expect(handleDelete).not.toHaveBeenCalled()

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(handleDelete).toHaveBeenCalledWith(['lag-1', 'lag-2'])
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
  })

  it('keeps modal open and selection intact when onDelete rejects', async () => {
    const handleDelete = jest
      .fn()
      .mockRejectedValue(new Error('Delete failed'))
    render(<EdgeLagTable dataSource={MOCK_LAGS} onDelete={handleDelete} />)

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(handleDelete).toHaveBeenCalledWith(['lag-1'])
    })
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()
    expect(screen.getByText('1 selected')).toBeInTheDocument()
  })
})
