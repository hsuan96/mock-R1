import { Input, Select } from 'antd'
import styled from 'styled-components'
import { Venue } from '../../../../Edge/types'

export interface EdgeFilterBarProps {
  searchText: string
  selectedVenue?: Venue
  onSearchChange: (value: string) => void
  onVenueChange: (venue?: Venue) => void
}

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
`

const SearchInput = styled(Input.Search)`
  width: 240px;
`

const VenueSelect = styled(Select)`
  width: 180px;
` as typeof Select

const VENUE_OPTIONS = Object.values(Venue)

export function EdgeFilterBar({
  searchText,
  selectedVenue,
  onSearchChange,
  onVenueChange,
}: EdgeFilterBarProps) {
  return (
    <FilterContainer>
      <SearchInput
        allowClear
        placeholder="Search RUCKUS Edge"
        value={searchText}
        onChange={(event) => onSearchChange(event.target.value)}
        onSearch={(value) => onSearchChange(value)}
      />
      <VenueSelect<Venue>
        allowClear
        placeholder="Venue"
        value={selectedVenue}
        onChange={(value) => onVenueChange(value)}
      >
        {VENUE_OPTIONS.map((venue) => (
          <Select.Option key={venue} value={venue}>
            {venue}
          </Select.Option>
        ))}
      </VenueSelect>
    </FilterContainer>
  )
}

export default EdgeFilterBar
