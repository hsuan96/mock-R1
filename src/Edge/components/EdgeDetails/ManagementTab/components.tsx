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
  font-size: 13px;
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
  border-top: 1px solid #e8e8e8;
  padding-top: 16px;
`

export const ReportCardStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
`
