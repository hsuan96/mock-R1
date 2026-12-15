import { useMemo, useState } from 'react'
import { Badge, message, Modal, Select, Spin, Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import { generatePath, Link, useHistory } from 'react-router-dom'
import { DEFAULT_TABLE_PAGINATION, RoutePath } from '../../../constants'
import {
  useDeleteEdgeMutation,
  useGetEdgeListQuery,
} from '../../services'
import { type Edge, EdgeStatus, Venue } from '../../types'
import { getApiErrorMessage } from '../../utils'
import {
  ActionBar,
  ActionButton,
  FilterContainer,
  SearchInput,
  SelectionCount,
  TableWrapper,
  VenueSelect,
} from './components'

const VENUE_OPTIONS = Object.values(Venue)

const STATUS_BADGE_MAP: Record<
  EdgeStatus,
  { status: 'success' | 'error' | 'default'; text: string }
> = {
  [EdgeStatus.UP]: { status: 'success', text: 'Operational' },
  [EdgeStatus.DOWN]: { status: 'error', text: 'Down' },
  [EdgeStatus.UNKNOWN]: { status: 'default', text: 'Unknown' },
}

// Note: 目前未跨頁複用，將資料查詢、預設分頁與 Edit/Delete 操作內聚於此以精簡 props；未來若有複用需求再外抽
export function EdgeTable() {
  const history = useHistory()
  const { data, isLoading } = useGetEdgeListQuery()
  const [deleteEdge, { isLoading: isDeleting }] = useDeleteEdgeMutation()

  const [searchText, setSearchText] = useState('')
  const [selectedVenue, setSelectedVenue] = useState<Venue | undefined>(
    undefined
  )
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const handleSearchChange = (value: string) => {
    setSearchText(value)
  }

  const handleVenueChange = (venue?: Venue) => {
    setSelectedVenue(venue)
  }

  const filteredData = useMemo(() => {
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

  const selectedRecords = filteredData.filter((item) =>
    selectedRowKeys.includes(item.edgeId)
  )

  const handleEditClick = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    history.push(
      generatePath(RoutePath.EDGE_UPDATE, { edgeId: selectedRecords[0].edgeId })
    )
  }

  const handleDeleteClick = () => {
    if (selectedRecords.length === 0) {
      return
    }
    setIsDeleteModalVisible(true)
  }

  const handleConfirmDelete = async () => {
    try {
      const edgeIds = selectedRecords.map((item) => item.edgeId)
      await deleteEdge(edgeIds).unwrap()
      message.success('RUCKUS Edge deleted successfully')
      setSelectedRowKeys([])
      setIsDeleteModalVisible(false)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete RUCKUS Edge'))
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

      <Spin spinning={isLoading || isDeleting}>
        <Table<Edge>
          rowKey="edgeId"
          columns={columns}
          dataSource={filteredData}
          pagination={DEFAULT_TABLE_PAGINATION}
          rowSelection={{
            selectedRowKeys,
            onChange: (keys) => setSelectedRowKeys(keys.map(String)),
          }}
        />
      </Spin>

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
