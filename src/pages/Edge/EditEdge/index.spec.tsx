import { fireEvent, screen, waitFor } from '@testing-library/react'
import { message } from 'antd'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { EdgeRoutePath } from '../../../Edge/routes'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EditEdge } from './index'

describe('EditEdge', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('loads existing edge data, disables Serial Number, and saves updates', async () => {
    const successSpy = jest
      .spyOn(message, 'success')
      .mockImplementation(jest.fn())

    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-002/update']}>
        <Route exact path={EdgeRoutePath.UPDATE} component={EditEdge} />
        <Route exact path={RoutePath.EDGES}>
          <div>Edge List Page</div>
        </Route>
      </MemoryRouter>
    )

    expect(
      screen.getByRole('heading', { name: 'Edit RUCKUS Edge' })
    ).toBeInTheDocument()

    const nameInput = await screen.findByDisplayValue('Taichung-Edge-001')
    const serialInput = screen.getByPlaceholderText('Enter 8-digit Serial Number')
    expect(serialInput).toBeDisabled()
    expect(serialInput).toHaveValue('10000002')

    fireEvent.change(nameInput, { target: { value: 'Taichung-Edge-Updated' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(successSpy).toHaveBeenCalledWith(
        'RUCKUS Edge updated successfully'
      )
      expect(screen.getByText('Edge List Page')).toBeInTheDocument()
    })
  })

  it('shows 404 result when edge is not found', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/non-existent/update']}>
        <Route exact path={EdgeRoutePath.UPDATE} component={EditEdge} />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge not found')).toBeInTheDocument()
  })
})
