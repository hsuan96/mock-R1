import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { EdgeList } from './EdgeList'

describe('EdgeList', () => {
  it('renders RUCKUS Edge heading, filter bar, and table', () => {
    render(
      <MemoryRouter initialEntries={[RoutePath.EDGES]}>
        <EdgeList />
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'RUCKUS Edge' })
    ).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText('Search RUCKUS Edge')
    ).toBeInTheDocument()
    expect(screen.getByText('Ruckus Edge144_1')).toBeInTheDocument()
    expect(screen.getByText('vSE_905_upgrade')).toBeInTheDocument()
  })

  it('navigates to Create Edge when Add button is clicked', () => {
    render(
      <MemoryRouter initialEntries={[RoutePath.EDGES]}>
        <Route exact path={RoutePath.EDGES} component={EdgeList} />
        <Route exact path={RoutePath.EDGE_CREATE}>
          <div>Create Edge Destination</div>
        </Route>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add' }))
    expect(screen.getByText('Create Edge Destination')).toBeInTheDocument()
  })

  it('filters edges locally by search text and triggers onSearch callback', () => {
    const handleSearch = jest.fn()
    render(
      <MemoryRouter>
        <EdgeList onSearch={handleSearch} />
      </MemoryRouter>
    )

    const searchInput = screen.getByPlaceholderText('Search RUCKUS Edge')
    fireEvent.change(searchInput, { target: { value: 'vSE_905' } })

    expect(handleSearch).toHaveBeenCalledWith('vSE_905')
    expect(screen.getByText('vSE_905_upgrade')).toBeInTheDocument()
    expect(screen.queryByText('Ruckus Edge144_1')).not.toBeInTheDocument()
  })

  it('filters edges locally by Venue enum and triggers onVenueChange callback', () => {
    const handleVenueChange = jest.fn()
    render(
      <MemoryRouter>
        <EdgeList onVenueChange={handleVenueChange} />
      </MemoryRouter>
    )

    const selectTrigger = screen.getByRole('combobox')
    fireEvent.mouseDown(selectTrigger)
    fireEvent.click(screen.getByTitle('Taichung'))

    expect(handleVenueChange).toHaveBeenCalledWith('Taichung')
    expect(screen.getByText('vSE_905_upgrade')).toBeInTheDocument()
    expect(screen.queryByText('Ruckus Edge144_1')).not.toBeInTheDocument()
  })
})
