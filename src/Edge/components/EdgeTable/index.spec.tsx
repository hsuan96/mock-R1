import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { type Edge, EdgeStatus, Venue } from '../../types'
import { EdgeTable } from './index'

const MOCK_DATA: Edge[] = [
  {
    edgeId: 'edge-1',
    name: 'Ruckus Edge144_1',
    venue: Venue.Taipei,
    serialNumber: 10000001,
    description: 'Taipei Edge',
    status: EdgeStatus.UP,
  },
  {
    edgeId: 'edge-2',
    name: 'vSE_905_upgrade',
    venue: Venue.Taichung,
    serialNumber: 10000002,
    description: 'Taichung Edge',
    status: EdgeStatus.DOWN,
  },
]

describe('EdgeTable', () => {
  it('renders columns and links device name to detail page', () => {
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('columnheader', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Edge Status' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Venue' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Serial Number' })
    ).toBeInTheDocument()

    const link = screen.getByRole('link', { name: 'Ruckus Edge144_1' })
    expect(link).toHaveAttribute('href', '/edges/edge-1/details')
  })

  it('filters rows by search text and Venue enum', () => {
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: 'vSE_905' },
    })
    expect(screen.getByText('vSE_905_upgrade')).toBeInTheDocument()
    expect(screen.queryByText('Ruckus Edge144_1')).not.toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: '' },
    })
    fireEvent.mouseDown(screen.getByRole('combobox'))
    fireEvent.click(screen.getByTitle('Taipei'))

    expect(screen.getByText('Ruckus Edge144_1')).toBeInTheDocument()
    expect(screen.queryByText('vSE_905_upgrade')).not.toBeInTheDocument()
  })

  it('calls onEdit with selected edgeId when one row is selected and Edit is clicked', () => {
    const handleEdit = jest.fn()
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} onEdit={handleEdit} />
      </MemoryRouter>
    )

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    expect(handleEdit).toHaveBeenCalledWith('edge-1')
  })

  it('closes modal on Cancel and calls onDelete on Confirm', async () => {
    const handleDelete = jest.fn().mockResolvedValue(undefined)
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} onDelete={handleDelete} />
      </MemoryRouter>
    )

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
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()

    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(handleDelete).toHaveBeenCalledWith(['edge-1', 'edge-2'])
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
  })

  it('keeps modal open and selection intact when onDelete rejects', async () => {
    const handleDelete = jest
      .fn()
      .mockRejectedValue(new Error('Delete failed'))
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} onDelete={handleDelete} />
      </MemoryRouter>
    )

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(handleDelete).toHaveBeenCalledWith(['edge-1'])
    })
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()
    expect(screen.getByText('1 selected')).toBeInTheDocument()
  })
})
