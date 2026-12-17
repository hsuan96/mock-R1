import { render, screen } from '@testing-library/react'
import { Tabs } from 'antd'
import { ThemeColor } from '../../constants'
import { OrangeTabs } from './index'

const { TabPane } = Tabs

describe('OrangeTabs', () => {
  it('uses weight 400 and default dark active text when activeTextHighlight is false', () => {
    render(
      <OrangeTabs activeKey="overview">
        <TabPane tab="Overview" key="overview">
          Overview Content
        </TabPane>
      </OrangeTabs>
    )

    const activeBtn = screen.getByRole('tab', { name: 'Overview' })
    expect(activeBtn).toHaveStyle({
      fontWeight: '400',
      color: ThemeColor.TEXT_PRIMARY,
      textShadow: 'none',
    })
  })

  it('highlights active tab text in R1 orange when activeTextHighlight is true', () => {
    render(
      <OrangeTabs activeKey="lags" activeTextHighlight>
        <TabPane tab="LAGs" key="lags">
          LAGs Content
        </TabPane>
      </OrangeTabs>
    )

    const activeBtn = screen.getByRole('tab', { name: 'LAGs' })
    expect(activeBtn).toHaveStyle({
      fontWeight: '400',
      color: ThemeColor.PRIMARY,
      textShadow: 'none',
    })
  })
})
