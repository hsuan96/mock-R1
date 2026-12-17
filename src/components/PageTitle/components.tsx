import { Typography } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../constants'

const { Title } = Typography

export const StyledTitle = styled(Title)<{ $marginBottom: number }>`
  && {
    margin-bottom: ${({ $marginBottom }) => $marginBottom}px;
    font-size: 26px;
    font-weight: 400;
    line-height: 1.3;
    color: ${ThemeColor.TEXT_PRIMARY};
  }
`
