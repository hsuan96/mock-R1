import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { CreateEdge } from './CreateEdge'

describe('CreateEdge', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders breadcrumb and Add RUCKUS Edge heading', () => {
    renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.EDGE_CREATE]}>
        <CreateEdge />
      </MemoryRouter>
    )

    expect(screen.getByRole('link', { name: 'RUCKUS Edges' })).toHaveAttribute(
      'href',
      RoutePath.EDGES
    )
    expect(
      screen.getByRole('heading', { name: 'Add RUCKUS Edge' })
    ).toBeInTheDocument()
  })

  it('navigates back to /edges when Cancel is clicked', () => {
    renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.EDGE_CREATE]}>
        <Route exact path={RoutePath.EDGE_CREATE} component={CreateEdge} />
        <Route exact path={RoutePath.EDGES}>
          <div>Edge List Page</div>
        </Route>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.getByText('Edge List Page')).toBeInTheDocument()
  })

  it('creates edge via edgeApi, shows success message, and navigates to /edges', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(
      <MemoryRouter initialEntries={[RoutePath.EDGE_CREATE]}>
        <Route exact path={RoutePath.EDGE_CREATE} component={CreateEdge} />
        <Route exact path={RoutePath.EDGES}>
          <div>Edge List Page</div>
        </Route>
      </MemoryRouter>
    )

    fireEvent.mouseDown(screen.getByRole('combobox'))
    fireEvent.click(screen.getByTitle('Taipei'))

    fireEvent.change(screen.getByPlaceholderText('Enter RUCKUS Edge Name'), {
      target: { value: 'Ruckus Edge144' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter 6-digit Serial Number'), {
      target: { value: '123456' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Add' }))

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith(
        'RUCKUS Edge created successfully'
      )
      expect(screen.getByText('Edge List Page')).toBeInTheDocument()
    })
  })
})
