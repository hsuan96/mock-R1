import { fireEvent, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { renderWithStore } from '../../../test-utils/renderWithStore'
import { EdgeRoutePath } from '../../routes'
import { EdgeDetails } from './index'

describe('EdgeDetails', () => {
  it('loads edge via EdgeDetailProvider, renders header and tabs, and switches to Management tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/overview']}>
        <Route exact path={EdgeRoutePath.DETAILS_TAB} component={EdgeDetails} />
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Taipei-Edge-001' })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Configure' })
    ).toBeInTheDocument()
    expect(await screen.findByText('WAN-LAG-02')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: 'Management' }))
    expect(screen.getByText('Airtime Utilization 2.4 GHz')).toBeInTheDocument()
    expect(
      screen.getByText('Top APs by Airtime Utilization')
    ).toBeInTheDocument()
  })

  it('shows 404 result when edge is not found', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/non-existent/details/overview']}>
        <Route exact path={EdgeRoutePath.DETAILS_TAB} component={EdgeDetails} />
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge not found')).toBeInTheDocument()
  })

  it('redirects invalid tabName to overview tab', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/edge-001/details/invalid-tab']}>
        <Route exact path={EdgeRoutePath.DETAILS_TAB} component={EdgeDetails} />
      </MemoryRouter>
    )

    expect(
      await screen.findByRole('heading', { name: 'Taipei-Edge-001' })
    ).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute(
      'aria-selected',
      'true'
    )
    expect(await screen.findByText('WAN-LAG-02')).toBeInTheDocument()
  })
})
