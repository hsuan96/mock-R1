import { render, screen } from '@testing-library/react'
import { TopApsAirtimeChart, type TopApAirtimeItem } from './index'

const MOCK_AP_DATA: TopApAirtimeItem[] = [
  { apName: 'R370_116_89', utilization: 66.2 },
  { apName: 'AP#492372003431', utilization: 61.8 },
]

describe('TopApsAirtimeChart', () => {
  it('renders chart title and passes AP airtime data to Column chart', () => {
    render(<TopApsAirtimeChart data={MOCK_AP_DATA} />)

    expect(
      screen.getByText('Top APs by Airtime Utilization')
    ).toBeInTheDocument()

    const chart = screen.getByTestId('mock-column-chart')
    expect(chart).toHaveAttribute('data-count', '2')
    expect(chart).toHaveAttribute('data-x-field', 'apName')
    expect(chart).toHaveAttribute('data-y-field', 'utilization')
    expect(chart).toHaveAttribute('data-items', JSON.stringify(MOCK_AP_DATA))
  })
})
