import { useMemo, useState } from 'react'
import { Button, Typography } from 'antd'
import { useHistory } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeTable } from '../../../Edge/components/EdgeTable'
import { type Edge, EdgeStatus, Venue } from '../../../Edge/types'
import { EdgeFilterBar } from './components'

const { Title } = Typography

export interface EdgeListProps {
  onSearch?: (keyword: string) => void
  onVenueChange?: (venue?: Venue) => void
}

const BREADCRUMB_ITEMS = [
  {
    key: RoutePath.EDGES,
    label: 'RUCKUS Edge',
  },
]

const MOCK_EDGES: Edge[] = [
  {
    edgeId: 'edge-1',
    name: 'Ruckus Edge144_1',
    venue: Venue.Taipei,
    serialNumber: 392238000346,
    description: 'Taipei primary edge',
    status: EdgeStatus.UP,
  },
  {
    edgeId: 'edge-2',
    name: 'vSE_905_upgrade',
    venue: Venue.Taichung,
    serialNumber: 392238000905,
    description: 'Taichung edge node',
    status: EdgeStatus.DOWN,
  },
  {
    edgeId: 'edge-3',
    name: 'Edge_KHH_01',
    venue: Venue.KaohSiung,
    serialNumber: 392238001024,
    description: 'Kaohsiung edge node',
    status: EdgeStatus.UNKNOWN,
  },
]

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`

const PageTitle = styled(Title)`
  && {
    margin-bottom: 0;
  }
`

export function EdgeList({ onSearch, onVenueChange }: EdgeListProps) {
  const history = useHistory()
  const [searchText, setSearchText] = useState('')
  const [selectedVenue, setSelectedVenue] = useState<Venue | undefined>(undefined)

  const handleSearchChange = (value: string) => {
    setSearchText(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  const handleVenueChange = (venue?: Venue) => {
    setSelectedVenue(venue)
    if (onVenueChange) {
      onVenueChange(venue)
    }
  }

  const filteredEdges = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase()
    return MOCK_EDGES.filter((edge) => {
      const matchesSearch =
        !normalizedSearch ||
        edge.name.toLowerCase().includes(normalizedSearch) ||
        String(edge.serialNumber).includes(normalizedSearch)
      const matchesVenue = !selectedVenue || edge.venue === selectedVenue
      return matchesSearch && matchesVenue
    })
  }, [searchText, selectedVenue])

  return (
    <div>
      <PageBreadcrumb items={BREADCRUMB_ITEMS} />
      <HeaderRow>
        <PageTitle level={2}>RUCKUS Edge</PageTitle>
        <Button
          type="primary"
          onClick={() => history.push(RoutePath.EDGE_CREATE)}
        >
          Add
        </Button>
      </HeaderRow>
      <EdgeFilterBar
        searchText={searchText}
        selectedVenue={selectedVenue}
        onSearchChange={handleSearchChange}
        onVenueChange={handleVenueChange}
      />
      <EdgeTable dataSource={filteredEdges} />
    </div>
  )
}

export default EdgeList
