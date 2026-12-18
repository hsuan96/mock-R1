import { Card } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../../../constants'

export const ChartCard = styled(Card)`
  height: 100%;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  background-color: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);

  && .ant-card-body {
    padding: 20px 24px;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
`

export const ChartTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  color: ${ThemeColor.TEXT_PRIMARY};
  margin-bottom: 16px;
`

export const ChartContainer = styled.div`
  flex: 1;
  min-height: 340px;
`
