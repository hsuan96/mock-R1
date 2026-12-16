import { Typography } from 'antd'
import styled from 'styled-components'
import { pageTitleStyle } from '../../../styles'

const { Title } = Typography

export const PageTitle = styled(Title)`
  ${pageTitleStyle}
  && {
    margin-bottom: 24px;
  }
`
