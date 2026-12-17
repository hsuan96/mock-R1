import { fireEvent, render, screen } from '@testing-library/react'
import { TableActionBar } from './index'

describe('TableActionBar', () => {
  it('renders nothing when selectedCount is 0', () => {
    const { container } = render(
      <TableActionBar
        selectedCount={0}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('shows Edit and Delete buttons when 1 item is selected', () => {
    const handleEdit = jest.fn()
    const handleDelete = jest.fn()

    render(
      <TableActionBar
        selectedCount={1}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    )

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    expect(handleEdit).toHaveBeenCalledTimes(1)
    expect(handleDelete).toHaveBeenCalledTimes(1)
  })

  it('hides Edit button when multiple items are selected', () => {
    render(
      <TableActionBar
        selectedCount={2}
        onEdit={jest.fn()}
        onDelete={jest.fn()}
      />
    )

    expect(screen.getByText('2 selected')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Edit' })
    ).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()
  })
})
