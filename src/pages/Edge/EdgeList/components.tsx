import { Button, Typography } from 'antd'
import styled from 'styled-components'
import { pageTitleStyle, primaryButtonStyle } from '../../../styles'

const { Title } = Typography

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

export const PageTitle = styled(Title)`
  ${pageTitleStyle}
  && {
    margin-bottom: 0;
  }
`

export const AddButton = styled(Button)`
  ${primaryButtonStyle}
`
