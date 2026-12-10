import { useMemo, useState } from 'react'
import { Button, message, Typography } from 'antd'
import { useHistory } from 'react-router-dom'
import styled from 'styled-components'
import { PageBreadcrumb } from '../../../components'
import { RoutePath } from '../../../constants'
import { EdgeTable } from '../../../Edge/components/EdgeTable'
import {
  useDeleteEdgeMutation,
  useGetEdgeListQuery,
} from '../../../Edge/services'
import { type Edge, Venue } from '../../../Edge/types'
import { getApiErrorMessage } from '../../../Edge/utils'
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

  const { data, isLoading } = useGetEdgeListQuery()
  const [deleteEdge, { isLoading: isDeleting }] = useDeleteEdgeMutation()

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

  const handleDelete = async (records: Edge[]) => {
    try {
      const ids = records.map((item) => item.edgeId)
      await deleteEdge(ids).unwrap()
      message.success('RUCKUS Edge deleted successfully')
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete RUCKUS Edge'))
    }
  }

  const filteredEdges = useMemo(() => {
    const edges = data?.list ?? []
    const normalizedSearch = searchText.trim().toLowerCase()
    return edges.filter((edge) => {
      const matchesSearch =
        !normalizedSearch ||
        edge.name.toLowerCase().includes(normalizedSearch) ||
        String(edge.serialNumber).includes(normalizedSearch)
      const matchesVenue = !selectedVenue || edge.venue === selectedVenue
      return matchesSearch && matchesVenue
    })
  }, [data, searchText, selectedVenue])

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
      <EdgeTable
        dataSource={filteredEdges}
        loading={isLoading || isDeleting}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default EdgeList
