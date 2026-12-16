import { Breadcrumb } from 'antd'
import styled from 'styled-components'
import { ThemeColor } from '../../constants'

export const StyledBreadcrumb = styled(Breadcrumb)`
  && {
    margin-bottom: 4px;
    font-size: 12px;
    line-height: 1.2;
    color: ${ThemeColor.PRIMARY};
  }

  && a,
  && li:last-child a,
  && .ant-breadcrumb-link {
    color: ${ThemeColor.PRIMARY};
  }

  && a:hover {
    color: ${ThemeColor.PRIMARY_HOVER};
  }

  && .ant-breadcrumb-separator,
  && li:last-child > .ant-breadcrumb-separator {
    display: inline;
    margin: 0 6px;
    color: ${ThemeColor.PRIMARY};
  }
`
