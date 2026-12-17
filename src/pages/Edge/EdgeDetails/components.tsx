import { Badge } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../constants'

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
`

export const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const StatusBadge = styled(Badge)`
  && .ant-badge-status-dot {
    width: 8px;
    height: 8px;
  }

  && .ant-badge-status-success {
    background-color: ${ThemeColor.SUCCESS};
  }
`
