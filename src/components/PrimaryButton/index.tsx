import { type ButtonProps } from 'antd'
import { StyledPrimaryButton } from './components'

export function PrimaryButton({
  type = 'primary',
  children,
  ...rest
}: ButtonProps) {
  return (
    <StyledPrimaryButton type={type} {...rest}>
      {children}
    </StyledPrimaryButton>
  )
}

export default PrimaryButton
