import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { EdgeStatus, Venue } from '../../types'
import { EdgeForm } from './index'

describe('EdgeForm', () => {
  it('shows required validation messages when submitting empty form', async () => {
    const handleSubmit = jest.fn()

    render(
      <MemoryRouter>
        <EdgeForm onSubmit={handleSubmit} />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(await screen.findByText('please enter Venue')).toBeInTheDocument()
    expect(
      await screen.findByText('please enter RUCKUS Edge Name')
    ).toBeInTheDocument()
    expect(
      await screen.findByText('please enter Serial Number')
    ).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('validates 8-digit serial number format', async () => {
    const handleSubmit = jest.fn()

    render(
      <MemoryRouter>
        <EdgeForm onSubmit={handleSubmit} />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByPlaceholderText('Enter 8-digit Serial Number'), {
      target: { value: '12345' },
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add' }))

    expect(
      await screen.findByText('Serial Number must be 8 digits')
    ).toBeInTheDocument()
    expect(handleSubmit).not.toHaveBeenCalled()
  })

  it('derives edit mode from initialValues and disables Serial Number', async () => {
    const handleSubmit = jest.fn()

    render(
      <MemoryRouter>
        <EdgeForm
          initialValues={{
            edgeId: 'edge-1',
            venue: Venue.Taipei,
            cluster: 'Cluster-A',
            name: 'Ruckus Edge144',
            serialNumber: 12345678,
            description: 'Test device',
            status: EdgeStatus.UP,
          }}
          onSubmit={handleSubmit}
        />
      </MemoryRouter>
    )

    const serialInput = screen.getByPlaceholderText('Enter 8-digit Serial Number')
    expect(serialInput).toBeDisabled()
    expect(serialInput).toHaveValue('12345678')
    expect(screen.getByPlaceholderText('Enter RUCKUS Edge Name')).toHaveValue(
      'Ruckus Edge144'
    )
    expect(screen.getByPlaceholderText('Enter Cluster name')).toHaveValue(
      'Cluster-A'
    )

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        venue: Venue.Taipei,
        cluster: 'Cluster-A',
        name: 'Ruckus Edge144',
        serialNumber: '12345678',
        description: 'Test device',
      })
    })
  })

  it('navigates to /edges by default when Cancel button is clicked', () => {
    const handleSubmit = jest.fn()

    render(
      <MemoryRouter initialEntries={[RoutePath.EDGE_CREATE]}>
        <Route exact path={RoutePath.EDGE_CREATE}>
          <EdgeForm onSubmit={handleSubmit} />
        </Route>
        <Route exact path={RoutePath.EDGES}>
          <div>Edge List Destination</div>
        </Route>
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(screen.getByText('Edge List Destination')).toBeInTheDocument()
  })
})
