import { Card } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../../../constants'

export const StyledReportCard = styled(Card)`
  flex: 1;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  background-color: #ffffff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);

  && .ant-card-body {
    padding: 16px 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
`

export const ReportCardTitle = styled.div`
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  color: ${ThemeColor.TEXT_PRIMARY};
  margin-bottom: 8px;
`

export const ReportCardValue = styled.div`
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
  color: rgba(0, 0, 0, 0.9);
  margin-bottom: 10px;
`

export const ReportCardCaption = styled.div`
  font-size: 10px;
  font-weight: 400;
  line-height: 1.4;
  color: rgba(0, 0, 0, 0.45);
`
