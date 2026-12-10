import { Typography } from 'antd'
import styled from 'styled-components'

const { Title } = Typography

export const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

export const PageTitle = styled(Title)`
  && {
    margin-bottom: 0;
  }
`
