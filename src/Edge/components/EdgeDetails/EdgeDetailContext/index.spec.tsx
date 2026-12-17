import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route } from 'react-router-dom'
import { renderWithStore } from '../../../../test-utils/renderWithStore'
import { EdgeRoutePath } from '../../../routes'
import { EdgeDetailProvider, useEdgeDetailContext } from './index'

function EdgeConsumer() {
  const edge = useEdgeDetailContext()
  return <div>{edge.name}</div>
}

describe('EdgeDetailContext', () => {
  it('fetches edge via getEdge API and exposes it to consumers', async () => {
    renderWithStore(
      <MemoryRouter>
        <EdgeDetailProvider edgeId="edge-001">
          <EdgeConsumer />
        </EdgeDetailProvider>
      </MemoryRouter>
    )

    expect(await screen.findByText('Taipei-Edge-001')).toBeInTheDocument()
  })

  it('shows 404 result and navigates back to edge list when edge is not found', async () => {
    renderWithStore(
      <MemoryRouter initialEntries={['/edges/non-existent/details']}>
        <Route path={EdgeRoutePath.DETAILS}>
          <EdgeDetailProvider edgeId="non-existent">
            <EdgeConsumer />
          </EdgeDetailProvider>
        </Route>
        <Route exact path={EdgeRoutePath.LIST}>
          <div>Edge List Page</div>
        </Route>
      </MemoryRouter>
    )

    expect(await screen.findByText('Edge not found')).toBeInTheDocument()
    fireEvent.click(
      screen.getByRole('button', { name: 'Back to RUCKUS Edges' })
    )
    expect(screen.getByText('Edge List Page')).toBeInTheDocument()
  })

  it('throws when useEdgeDetailContext is called outside EdgeDetailProvider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(jest.fn())

    expect(() => render(<EdgeConsumer />)).toThrow(
      'useEdgeDetailContext must be used within an EdgeDetailProvider'
    )

    consoleSpy.mockRestore()
  })
})
