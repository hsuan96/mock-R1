import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { EdgeRoutePath } from '../../../Edge/routes'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { CreateEdge } from './index'

describe('CreateEdge', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('renders breadcrumb and Add RUCKUS Edge heading', () => {
    renderWithStore(
      <MemoryRouter initialEntries={[EdgeRoutePath.CREATE]}>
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
      <MemoryRouter initialEntries={[EdgeRoutePath.CREATE]}>
        <Route exact path={EdgeRoutePath.CREATE} component={CreateEdge} />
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
      <MemoryRouter initialEntries={[EdgeRoutePath.CREATE]}>
        <Route exact path={EdgeRoutePath.CREATE} component={CreateEdge} />
        <Route exact path={RoutePath.EDGES}>
          <div>Edge List Page</div>
        </Route>
      </MemoryRouter>
    )

    const comboboxes = screen.getAllByRole('combobox')
    fireEvent.mouseDown(comboboxes[0])
    fireEvent.click(screen.getByTitle('Taipei'))

    fireEvent.mouseDown(comboboxes[1])
    fireEvent.click(await screen.findByTitle('Edge-Cluster-001'))

    fireEvent.change(screen.getByPlaceholderText('Enter RUCKUS Edge Name'), {
      target: { value: 'Ruckus Edge144' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter 8-digit Serial Number'), {
      target: { value: '12345678' },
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
