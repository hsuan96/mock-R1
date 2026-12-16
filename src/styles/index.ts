import { css } from 'styled-components'
import { ThemeColor } from '../constants'

export const primaryButtonStyle = css`
  &&.ant-btn-primary {
    background-color: ${ThemeColor.PRIMARY};
    border-color: ${ThemeColor.PRIMARY};
    color: #ffffff;

    &:hover,
    &:focus {
      background-color: ${ThemeColor.PRIMARY_HOVER};
      border-color: ${ThemeColor.PRIMARY_HOVER};
      color: #ffffff;
    }

    &:active {
      background-color: ${ThemeColor.PRIMARY_ACTIVE};
      border-color: ${ThemeColor.PRIMARY_ACTIVE};
      color: #ffffff;
    }
  }
`

export const pageTitleStyle = css`
  && {
    font-size: 26px;
    font-weight: 400;
    line-height: 1.3;
    color: ${ThemeColor.TEXT_PRIMARY};
  }
`

export const orangeTabInkBarStyle = css`
  && .ant-tabs-ink-bar {
    background: ${ThemeColor.PRIMARY};
  }

  && .ant-tabs-tab:hover,
  && .ant-tabs-tab-btn:focus,
  && .ant-tabs-tab-btn:active {
    color: ${ThemeColor.PRIMARY};
  }
`
