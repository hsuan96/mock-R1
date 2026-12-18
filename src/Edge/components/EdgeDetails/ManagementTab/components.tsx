import { Card } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../../constants'

export const ToolbarRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 12px;
`

export const ViewToggleButton = styled.button`
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  background-color: #ffffff;
  color: rgba(0, 0, 0, 0.65);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;

  &:hover {
    border-color: ${ThemeColor.PRIMARY};
    color: ${ThemeColor.PRIMARY};
  }
`

export const DashboardPanel = styled.div`
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  padding: 16px;
  background-color: #fafafa;
`

export const ReportCardStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
`

export const ReportCard = styled(Card)`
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
