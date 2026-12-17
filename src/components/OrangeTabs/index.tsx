import { type TabsProps } from 'antd'
import { StyledTabs } from './components'

interface OrangeTabsProps extends TabsProps {
  activeTextHighlight?: boolean
}

export function OrangeTabs({
  activeTextHighlight = false,
  children,
  ...rest
}: OrangeTabsProps) {
  return (
    <StyledTabs $activeTextHighlight={activeTextHighlight} {...rest}>
      {children}
    </StyledTabs>
  )
}

export default OrangeTabs
