import { Button } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../constants'

export const StyledPrimaryButton = styled(Button)`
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
