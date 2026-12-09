import { Breadcrumb } from 'antd'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { RoutePath } from '../../constants'

export interface BreadcrumbItem {
  key: string
  label: string
  path?: RoutePath | string
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[]
}

const StyledBreadcrumb = styled(Breadcrumb)`
  margin-bottom: 16px;
`

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  return (
    <StyledBreadcrumb>
      {items.map((item) => (
        <Breadcrumb.Item key={item.key}>
          {item.path ? <Link to={item.path}>{item.label}</Link> : item.label}
        </Breadcrumb.Item>
      ))}
    </StyledBreadcrumb>
  )
}

export default PageBreadcrumb
