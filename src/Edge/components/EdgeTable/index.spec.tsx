import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { EdgeRoutePath } from '../../routes'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeTable } from './index'

describe('EdgeTable', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders columns and links device name to detail page', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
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

    const link = await screen.findByRole('link', { name: 'Taipei-Edge-001' })
    expect(link).toHaveAttribute('href', '/edges/edge-001/details')
  })

  it('filters rows by search text and Venue enum', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: 'Taichung-Edge-001' },
    })
    expect(screen.getByText('Taichung-Edge-001')).toBeInTheDocument()
    expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: '' },
    })
    fireEvent.mouseDown(screen.getByRole('combobox'))
    fireEvent.click(screen.getByTitle('Taipei'))

    expect(screen.getByText('Taipei-Edge-001')).toBeInTheDocument()
    expect(screen.queryByText('Taichung-Edge-001')).not.toBeInTheDocument()
  })

  it('navigates to Edit Edge when one row is selected and Edit is clicked', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={[EdgeRoutePath.LIST]}>
        <Route exact path={EdgeRoutePath.LIST}>
          <EdgeTable />
        </Route>
        <Route exact path={EdgeRoutePath.UPDATE}>
          <div>Edit Edge Destination</div>
        </Route>
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    expect(screen.getByText('Edit Edge Destination')).toBeInTheDocument()
  })

  it('closes modal on Cancel and deletes selected edge on Confirm', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(await screen.findByText('Kaohsiung-Edge-001')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[3])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
    expect(screen.getByText('Kaohsiung-Edge-001')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith(
        'RUCKUS Edge deleted successfully'
      )
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
      expect(screen.queryByText('Kaohsiung-Edge-001')).not.toBeInTheDocument()
    })
  })
})
