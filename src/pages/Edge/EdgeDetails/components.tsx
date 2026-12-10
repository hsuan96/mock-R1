import { Typography } from 'antd'
import styled from 'styled-components'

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
  && {
    margin-bottom: 0;
  }
`

export const ComingSoonWrapper = styled.div`
  padding: 48px 0;
  text-align: center;
  color: rgba(0, 0, 0, 0.45);
`
