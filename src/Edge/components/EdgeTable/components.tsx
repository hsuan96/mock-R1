import { Input, Select } from 'antd'
import styled from 'styled-components'

export const TableWrapper = styled.div`
  width: 100%;
`

export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`

export const SearchInput = styled(Input.Search)`
  width: 240px;
`

export const VenueSelect = styled(Select)`
  width: 180px;
` as typeof Select
