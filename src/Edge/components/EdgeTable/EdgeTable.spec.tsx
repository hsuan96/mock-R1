import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { type Edge, EdgeStatus, Venue } from '../../types'
import { EdgeTable } from './EdgeTable'

const MOCK_DATA: Edge[] = [
  {
    edgeId: 'edge-1',
    name: 'Ruckus Edge144_1',
    venue: Venue.Taipei,
    serialNumber: 392238,
    description: 'Taipei Edge',
    status: EdgeStatus.UP,
  },
  {
    edgeId: 'edge-2',
    name: 'vSE_905_upgrade',
    venue: Venue.Taichung,
    serialNumber: 392239,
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

    expect(screen.getByText('RUCKUS Edge')).toBeInTheDocument()
    expect(screen.getByText('Edge Status')).toBeInTheDocument()
    expect(screen.getByText('Venue')).toBeInTheDocument()
    expect(screen.getByText('Serial Number')).toBeInTheDocument()

    const link = screen.getByRole('link', { name: 'Ruckus Edge144_1' })
    expect(link).toHaveAttribute('href', '/edges/edge-1/details')
  })

  it('shows both Edit and Delete when one row is selected and supports single delete', () => {
    const handleEdit = jest.fn()
    const handleDelete = jest.fn()
    render(
      <MemoryRouter>
        <EdgeTable
          dataSource={MOCK_DATA}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </MemoryRouter>
    )

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    const editButton = screen.getByRole('button', { name: 'Edit' })
    const deleteButton = screen.getByRole('button', { name: 'Delete' })
    expect(editButton).toBeInTheDocument()
    expect(deleteButton).toBeInTheDocument()

    fireEvent.click(editButton)
    expect(handleEdit).toHaveBeenCalledWith(MOCK_DATA[0])

    fireEvent.click(deleteButton)
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Are you sure you want to delete the selected edge (Ruckus Edge144_1)?'
      )
    ).toBeInTheDocument()
  })

  it('shows only Delete action when multiple rows are selected', () => {
    render(
      <MemoryRouter>
        <EdgeTable dataSource={MOCK_DATA} />
      </MemoryRouter>
    )

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[0])

    expect(screen.getByText('2 selected')).toBeInTheDocument()
    const deleteButton = screen.getByRole('button', { name: 'Delete' })
    expect(deleteButton).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Edit' })
    ).not.toBeInTheDocument()

    fireEvent.click(deleteButton)
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Are you sure you want to delete the selected edges (Ruckus Edge144_1, vSE_905_upgrade)?'
      )
    ).toBeInTheDocument()
  })
})

// Note: 建議加上點擊 confirm / cancel 之後 modal有沒有不見，confirm 之後有沒有呼叫 api 之類的
