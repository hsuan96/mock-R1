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

export const ActionBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 12px;
  margin-bottom: 12px;
  background-color: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
`

export const SelectionCount = styled.span`
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
`

export const ActionButton = styled.button<{ $variant: 'edit' | 'delete' }>`
  background: none;
  border: none;
  padding: 0;
  font-size: 14px;
  cursor: pointer;
  color: ${({ $variant }) => ($variant === 'edit' ? '#1890ff' : '#ff4d4f')};

  &:hover {
    text-decoration: underline;
  }
`
