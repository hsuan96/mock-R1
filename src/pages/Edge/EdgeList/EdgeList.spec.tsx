import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeList } from './index'

describe('EdgeList', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders RUCKUS Edge heading, filter bar, and data from edgeApi', async () => {
    renderWithStore(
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

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()
    expect(screen.getByText('Taichung-Edge-001')).toBeInTheDocument()
  })

  it('navigates to Create Edge when Add button is clicked', () => {
    renderWithStore(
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

  it('filters edges locally by search text and triggers onSearch callback', async () => {
    const handleSearch = jest.fn()
    renderWithStore(
      <MemoryRouter>
        <EdgeList onSearch={handleSearch} />
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const searchInput = screen.getByPlaceholderText('Search RUCKUS Edge')
    fireEvent.change(searchInput, { target: { value: 'Taichung-Edge-001' } })

    expect(handleSearch).toHaveBeenCalledWith('Taichung-Edge-001')
    expect(screen.getByText('Taichung-Edge-001')).toBeInTheDocument()
    expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()
  })

  it('filters edges locally by Venue enum and triggers onVenueChange callback', async () => {
    const handleVenueChange = jest.fn()
    renderWithStore(
      <MemoryRouter>
        <EdgeList onVenueChange={handleVenueChange} />
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const selectTrigger = screen.getByRole('combobox')
    fireEvent.mouseDown(selectTrigger)
    fireEvent.click(screen.getByTitle('Taichung'))

    await waitFor(() => {
      expect(handleVenueChange).toHaveBeenCalledWith('Taichung')
      expect(screen.getByText('Taichung-Edge-001')).toBeInTheDocument()
      expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()
    })
  })

  it('deletes selected edge via edgeApi after modal confirmation', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.EDGES]}>
        <EdgeList />
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()

    const checkboxes = screen.getAllByRole('checkbox')
    fireEvent.click(checkboxes[1])
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }))

    const modalDeleteButtons = screen.getAllByRole('button', { name: 'Delete' })
    fireEvent.click(modalDeleteButtons[modalDeleteButtons.length - 1])

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith(
        'RUCKUS Edge deleted successfully'
      )
      expect(screen.queryByText('Taipei-Edge-001')).not.toBeInTheDocument()
    })
  })
})
