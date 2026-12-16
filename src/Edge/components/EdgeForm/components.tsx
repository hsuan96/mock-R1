import { Button } from 'antd'
import styled from 'styled-components'
import { primaryButtonStyle } from '../../../styles'

export const FormContainer = styled.div`
  max-width: 480px;
`

export const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 24px;
`

export const SubmitButton = styled(Button)`
  ${primaryButtonStyle}
`
