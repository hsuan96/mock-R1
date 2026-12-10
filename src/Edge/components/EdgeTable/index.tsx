import { useMemo, useState } from 'react'
import { Badge, Modal, Select, Table } from 'antd'
import type { ColumnsType, TablePaginationConfig } from 'antd/lib/table'
import { generatePath, Link, useHistory } from 'react-router-dom'
import { RoutePath } from '../../../constants'
import { type Edge, EdgeStatus, Venue } from '../../types'
import {
  ActionBar,
  ActionButton,
  FilterContainer,
  SearchInput,
  SelectionCount,
  TableWrapper,
  VenueSelect,
} from './components'

export interface EdgeTableProps {
  dataSource: Edge[]
  pagination?: false | TablePaginationConfig
  onDelete?: (records: Edge[]) => Promise<void> | void
  onSearch?: (keyword: string) => void
  onVenueChange?: (venue?: Venue) => void
}

const DEFAULT_PAGINATION: TablePaginationConfig = {
  pageSize: 10,
}

const VENUE_OPTIONS = Object.values(Venue)

const STATUS_BADGE_MAP: Record<
  EdgeStatus,
  { status: 'success' | 'error' | 'default'; text: string }
> = {
  [EdgeStatus.UP]: { status: 'success', text: 'Operational' },
  [EdgeStatus.DOWN]: { status: 'error', text: 'Down' },
  [EdgeStatus.UNKNOWN]: { status: 'default', text: 'Unknown' },
}

export function EdgeTable({
  dataSource,
  pagination = DEFAULT_PAGINATION,
  onDelete,
  onSearch,
  onVenueChange,
}: EdgeTableProps) {
  const history = useHistory()
  const [searchText, setSearchText] = useState('')
  const [selectedVenue, setSelectedVenue] = useState<Venue | undefined>(
    undefined
  )
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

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

  const filteredData = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase()
    return dataSource.filter((edge) => {
      const matchesSearch =
        !normalizedSearch ||
        edge.name.toLowerCase().includes(normalizedSearch) ||
        String(edge.serialNumber).includes(normalizedSearch)
      const matchesVenue = !selectedVenue || edge.venue === selectedVenue
      return matchesSearch && matchesVenue
    })
  }, [dataSource, searchText, selectedVenue])

  const selectedRecords = filteredData.filter((item) =>
    selectedRowKeys.includes(item.edgeId)
  )

  const handleEditClick = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    const target = selectedRecords[0]
    history.push(generatePath(RoutePath.EDGE_UPDATE, { edgeId: target.edgeId }))
  }

  const handleDeleteClick = () => {
    if (selectedRecords.length === 0) {
      return
    }
    setIsDeleteModalVisible(true)
  }

  const handleConfirmDelete = async () => {
    try {
      if (onDelete) {
        await onDelete(selectedRecords)
      }
      setSelectedRowKeys([])
      setIsDeleteModalVisible(false)
    } catch {
      // Errors are handled by caller / API layer
    }
  }

  const handleCancelDelete = () => {
    setIsDeleteModalVisible(false)
  }

  const columns: ColumnsType<Edge> = [
    {
      title: 'RUCKUS Edge',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Edge) => (
        <Link
          to={generatePath(RoutePath.EDGE_DETAILS, { edgeId: record.edgeId })}
        >
          {name}
        </Link>
      ),
    },
    {
      title: 'Edge Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: EdgeStatus) => {
        const badge =
          STATUS_BADGE_MAP[status] ?? STATUS_BADGE_MAP[EdgeStatus.UNKNOWN]
        return <Badge status={badge.status} text={badge.text} />
      },
    },
    {
      title: 'Venue',
      dataIndex: 'venue',
      key: 'venue',
    },
    {
      title: 'Serial Number',
      dataIndex: 'serialNumber',
      key: 'serialNumber',
    },
  ]

  return (
    <TableWrapper>
      <FilterContainer>
        <SearchInput
          allowClear
          placeholder="Search RUCKUS Edge"
          value={searchText}
          onChange={(event) => handleSearchChange(event.target.value)}
          onSearch={handleSearchChange}
        />
        <VenueSelect<Venue>
          allowClear
          placeholder="Venue"
          value={selectedVenue}
          onChange={handleVenueChange}
        >
          {VENUE_OPTIONS.map((venue) => (
            <Select.Option key={venue} value={venue}>
              {venue}
            </Select.Option>
          ))}
        </VenueSelect>
      </FilterContainer>

      {selectedRecords.length > 0 && (
        <ActionBar>
          <SelectionCount>{selectedRecords.length} selected</SelectionCount>
          {selectedRecords.length === 1 && (
            <ActionButton
              type="button"
              $variant="edit"
              onClick={handleEditClick}
            >
              Edit
            </ActionButton>
          )}
          <ActionButton
            type="button"
            $variant="delete"
            onClick={handleDeleteClick}
          >
            Delete
          </ActionButton>
        </ActionBar>
      )}

      <Table<Edge>
        rowKey="edgeId"
        columns={columns}
        dataSource={filteredData}
        pagination={pagination}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys.map(String)),
        }}
      />

      <Modal
        title="Confirm Deletion"
        visible={isDeleteModalVisible}
        destroyOnClose
        okText="Delete"
        okButtonProps={{ danger: true }}
        cancelText="Cancel"
        onOk={handleConfirmDelete}
        onCancel={handleCancelDelete}
      >
        <p>
          Are you sure you want to delete the selected{' '}
          {selectedRecords.length === 1 ? 'edge' : 'edges'} (
          {selectedRecords.map((item) => item.name).join(', ')})?
        </p>
      </Modal>
    </TableWrapper>
  )
}

export default EdgeTable
