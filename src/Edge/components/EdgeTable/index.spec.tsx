import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeRoutePath } from '../../routes'
import { EdgeTable } from './index'

describe('EdgeTable', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders hierarchical columns, starts collapsed, and expands cluster to show edge links', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('columnheader', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Cluster Status' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Node Status' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Venue' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Model' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'Serial Number' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('columnheader', { name: 'IP Address' })
    ).toBeInTheDocument()

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()
    expect(screen.getByText('Single Node')).toBeInTheDocument()
    expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: 'Expand Edge-Cluster-001' })
    )

    const link = await screen.findByRole('link', { name: 'Taipei-Edge-001' })
    expect(link).toHaveAttribute('href', '/edges/edge-001/details')
    expect(screen.getByText('192.0.2.1')).toBeInTheDocument()
  })

  it('filters by search text and Venue enum, auto-expands matches, and hides empty clusters', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: 'Taichung-Edge-001' },
    })

    expect(screen.getByText('Edge-Cluster-002')).toBeInTheDocument()
    expect(screen.getByText('Taichung-Edge-001')).toBeInTheDocument()
    expect(screen.queryByText('Edge-Cluster-001')).not.toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: '' },
    })
    fireEvent.mouseDown(screen.getByRole('combobox'))
    fireEvent.click(screen.getByTitle('Taipei'))

    expect(screen.getByText('Edge-Cluster-001')).toBeInTheDocument()
    expect(screen.getByText('Taipei-Edge-001')).toBeInTheDocument()
    expect(screen.queryByText('Edge-Cluster-003')).not.toBeInTheDocument()
    expect(screen.queryByText('Taichung-Edge-001')).not.toBeInTheDocument()
  })

  it('navigates to Edit Edge when an expanded edge row is selected and Edit is clicked', async () => {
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

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Expand Edge-Cluster-001' })
    )
    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    expect(screen.getByText('1 selected')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Delete' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Edit' }))
    expect(screen.getByText('Edit Edge Destination')).toBeInTheDocument()
  })

  it('hides Select all when collapsed, selects only expanded edges, and clears selection on collapse or filter', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()
    expect(
      screen.queryByRole('checkbox', { name: 'Select all' })
    ).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: 'Expand Edge-Cluster-001' })
    )
    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const selectAllCheckbox = screen.getByRole('checkbox', {
      name: 'Select all',
    })
    fireEvent.click(selectAllCheckbox)
    expect(screen.getByText('1 selected')).toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: 'Collapse Edge-Cluster-001' })
    )
    expect(screen.queryByText('1 selected')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('checkbox', { name: 'Select all' })
    ).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', { name: 'Expand Edge-Cluster-001' })
    )
    fireEvent.click(screen.getByRole('checkbox', { name: 'Select all' }))
    expect(screen.getByText('1 selected')).toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: 'Taichung-Edge-001' },
    })
    expect(screen.queryByText('1 selected')).not.toBeInTheDocument()

    fireEvent.change(screen.getByPlaceholderText('Search RUCKUS Edge'), {
      target: { value: '' },
    })
    expect(screen.queryByText('1 selected')).not.toBeInTheDocument()
  })

  it('deletes selected edge on Confirm and hides cluster when no edges remain', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(
      <MemoryRouter>
        <EdgeTable />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge-Cluster-001')).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Expand Edge-Cluster-001' })
    )
    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    expect(screen.getByText('Confirm Deletion')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => {
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
    })
    expect(screen.getByText('Taipei-Edge-001')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))
    const deleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(deleteButtons[deleteButtons.length - 1])

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith(
        'RUCKUS Edge deleted successfully'
      )
      expect(screen.queryByText('Confirm Deletion')).not.toBeInTheDocument()
      expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()
      expect(screen.queryByText('Edge-Cluster-001')).not.toBeInTheDocument()
    })
  })
})
