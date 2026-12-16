import { Button, Card, Statistic, Tabs } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../../constants'
import { orangeTabInkBarStyle } from '../../../../styles'

export const MetricsCard = styled(Card)`
  margin-bottom: 24px;
  background-color: #f7f7f7;
  border-radius: 2px;

  && .ant-card-body {
    padding: 28px 24px;
  }
`

export const MetricCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 112px;
  gap: 8px;
`

export const AlarmCheckCircle = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: ${ThemeColor.SUCCESS};
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
`

export const MetricLabel = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  color: rgba(0, 0, 0, 0.65);
`

export const ComingSoonWrapper = styled.div`
  padding: 32px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`

export const PortsLabel = styled.div`
  font-size: 12px;
  font-weight: 400;
  line-height: 1.3;
  color: rgba(0, 0, 0, 0.65);
  margin-bottom: 2px;
`

export const PortsCount = styled.div`
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
  color: rgba(0, 0, 0, 0.85);
`

export const MetricStatistic = styled(Statistic)`
  text-align: center;

  && .ant-statistic-title {
    font-size: 12px;
    font-weight: 600;
    color: rgba(0, 0, 0, 0.85);
    margin-bottom: 8px;
    text-align: center;
  }

  && .ant-statistic-content {
    display: inline-flex;
    align-items: baseline;
    justify-content: center;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.15;
    color: rgba(0, 0, 0, 0.85);
    white-space: nowrap;
  }

  && .ant-statistic-content-suffix {
    font-size: 13px;
    font-weight: 400;
    color: rgba(0, 0, 0, 0.65);
    margin-left: 4px;
  }
`

export const MoreDetailsButton = styled(Button)`
  && {
    font-size: 13px;
    padding: 0;
    height: auto;
  }
`

export const OverviewSubTabs = styled(Tabs)`
  ${orangeTabInkBarStyle}

  && .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
    color: ${ThemeColor.PRIMARY};
    font-weight: 600;
  }
`
