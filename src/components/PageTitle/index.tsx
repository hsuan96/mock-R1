import { type ComponentProps } from 'react'
import { type Typography } from 'antd'
import { StyledTitle } from './components'

type AntdTitleProps = ComponentProps<typeof Typography.Title>

interface PageTitleProps extends AntdTitleProps {
  marginBottom?: number
}

export function PageTitle({
  level = 2,
  marginBottom = 0,
  children,
  ...rest
}: PageTitleProps) {
  return (
    <StyledTitle level={level} $marginBottom={marginBottom} {...rest}>
      {children}
    </StyledTitle>
  )
}

export default PageTitle
