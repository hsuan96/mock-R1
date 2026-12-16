import { Badge, Button, Tabs, Typography } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../../constants'
import {
  orangeTabInkBarStyle,
  pageTitleStyle,
  primaryButtonStyle,
} from '../../../styles'

const { Title } = Typography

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

export const PageTitle = styled(Title)`
  ${pageTitleStyle}
  && {
    margin-bottom: 0;
  }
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

export const ConfigureButton = styled(Button)`
  ${primaryButtonStyle}
`

export const DetailTabs = styled(Tabs)`
  ${orangeTabInkBarStyle}

  && .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
    color: ${ThemeColor.TEXT_PRIMARY};
    font-weight: 600;
  }
`

export const ComingSoonWrapper = styled.div`
  padding: 48px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`
