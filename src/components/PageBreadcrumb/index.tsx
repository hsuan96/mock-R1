import { Breadcrumb } from 'antd'
import { Link } from 'react-router-dom'
import { RoutePath } from '../../constants'
import { StyledBreadcrumb } from './components'

export interface BreadcrumbItem {
  key: string
  label: string
  path?: RoutePath | string
}

interface PageBreadcrumbProps {
  items: BreadcrumbItem[]
}

export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  if (items.length === 0) {
    return null
  }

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
