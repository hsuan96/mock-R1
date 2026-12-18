import { fireEvent, render, screen } from '@testing-library/react'
import { ManagementTab } from './index'

describe('ManagementTab', () => {
  it('renders the three Airtime Utilization metric cards and time range', () => {
    render(<ManagementTab />)

    expect(screen.getByText('Airtime Utilization 2.4 GHz')).toBeInTheDocument()
    expect(screen.getByText('91.64%')).toBeInTheDocument()
    expect(screen.getByText('Airtime Utilization 5 GHz')).toBeInTheDocument()
    expect(screen.getByText('40.33%')).toBeInTheDocument()
    expect(screen.getByText('Airtime Utilization 6(5) GHz')).toBeInTheDocument()
    expect(screen.getByText('5.06%')).toBeInTheDocument()
    expect(
      screen.getAllByText('Time Range: 06/07/2026 02:35 PM-06/08/2026 02:35 PM')
    ).toHaveLength(3)
  })

  it('renders Top APs bar chart with 10 AP entries', () => {
    render(<ManagementTab />)

    expect(
      screen.getByText('Top APs by Airtime Utilization')
    ).toBeInTheDocument()

    const chart = screen.getByTestId('mock-column-chart')
    expect(chart).toHaveAttribute('data-count', '10')
    expect(chart).toHaveAttribute('data-x-field', 'apName')
    expect(chart).toHaveAttribute('data-y-field', 'utilization')

    const items = JSON.parse(chart.getAttribute('data-items') ?? '[]') as {
      apName: string
      utilization: number
    }[]
    expect(items.map((item) => item.apName)).toEqual(
      expect.arrayContaining([
        'R370_116_89',
        'AP#492372003431',
        'R550-9D:C0',
        'R575_117_182##',
        'R710-AP-RRM',
      ])
    )
  })

  it('shows Coming Soon... tooltip on hover of the top-right toggle button', async () => {
    render(<ManagementTab />)

    const toggleButton = screen.getByRole('button', { name: 'Toggle view' })
    fireEvent.mouseEnter(toggleButton)

    expect(await screen.findByText('Coming Soon...')).toBeInTheDocument()
  })
})
