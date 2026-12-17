import { Tabs } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../constants'

export const StyledTabs = styled(Tabs) <{ $activeTextHighlight: boolean }>`
  && > .ant-tabs-nav .ant-tabs-ink-bar {
    background: ${ThemeColor.PRIMARY};
  }

  && > .ant-tabs-nav .ant-tabs-tab:hover,
  && > .ant-tabs-nav .ant-tabs-tab-btn:focus,
  && > .ant-tabs-nav .ant-tabs-tab-btn:active {
    color: ${ThemeColor.PRIMARY};
  }

  && > .ant-tabs-nav .ant-tabs-tab.ant-tabs-tab-active .ant-tabs-tab-btn {
    color: ${({ $activeTextHighlight }) =>
    $activeTextHighlight ? ThemeColor.PRIMARY : ThemeColor.TEXT_PRIMARY};
    font-weight: 400;
  }
`
