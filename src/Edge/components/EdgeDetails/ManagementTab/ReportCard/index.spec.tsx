import { render, screen } from '@testing-library/react'
import { ReportCard } from './index'

describe('ReportCard', () => {
  it('renders title, value, and optional caption', () => {
    render(
      <ReportCard
        title="Airtime Utilization 2.4 GHz"
        value="91.64%"
        caption="Time Range: 06/07/2026 02:35 PM-06/08/2026 02:35 PM"
      />
    )

    expect(screen.getByText('Airtime Utilization 2.4 GHz')).toBeInTheDocument()
    expect(screen.getByText('91.64%')).toBeInTheDocument()
    expect(
      screen.getByText('Time Range: 06/07/2026 02:35 PM-06/08/2026 02:35 PM')
    ).toBeInTheDocument()
  })

  it('omits caption when not provided', () => {
    render(<ReportCard title="Active Devices" value={28} />)

    expect(screen.getByText('Active Devices')).toBeInTheDocument()
    expect(screen.getByText('28')).toBeInTheDocument()
    expect(screen.queryByText(/Time Range:/)).not.toBeInTheDocument()
  })
})
