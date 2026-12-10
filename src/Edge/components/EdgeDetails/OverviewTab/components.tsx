import { Card } from 'antd'
import styled from 'styled-components'

export const MetricsCard = styled(Card)`
  margin-bottom: 24px;
  background-color: #fafafa;
`

export const MetricCenter = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 96px;
  gap: 8px;
`

export const AlarmCheckCircle = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background-color: #52c41a;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
`

export const MetricLabel = styled.span`
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
`

export const LagHeaderActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
`

export const ComingSoonWrapper = styled.div`
  padding: 32px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`

export const PortsLabel = styled.div`
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
`

export const PortsCount = styled.div`
  font-size: 18px;
  font-weight: 600;
`
