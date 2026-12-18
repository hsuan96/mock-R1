import { useMemo, useState } from 'react'
import { Badge, Checkbox, message, Select, Spin, Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import { Link, useHistory } from 'react-router-dom'
import { DeleteConfirmModal, TableActionBar } from '../../../components'
import { DEFAULT_TABLE_PAGINATION } from '../../../constants'
import { getEdgeDetailsPath, getEdgeUpdatePath } from '../../routes'
import {
  useDeleteEdgeMutation,
  useGetEdgeClusterListQuery,
  useGetEdgeListQuery,
} from '../../services'
import { EdgeClusterStatus, EdgeStatus, Venue } from '../../types'
import { getApiErrorMessage } from '../../utils'
import {
  ExpandButton,
  ExpandSpacer,
  FilterContainer,
  SearchInput,
  TableWrapper,
  VenueSelect,
} from './components'
import {
  buildClusterEdgeTree,
  type ClusterTableRow,
  type EdgeTableRow,
} from './utils'

const VENUE_OPTIONS = Object.values(Venue)

const CLUSTER_STATUS_LABEL_MAP: Record<EdgeClusterStatus, string> = {
  [EdgeClusterStatus.SINGLE_NODE]: 'Single Node',
  [EdgeClusterStatus.READY]: 'Ready',
  [EdgeClusterStatus.DISCONNECTED]: 'Disconnected',
}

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
  const { data: clusterData, isLoading: isClustersLoading } =
    useGetEdgeClusterListQuery()
  const { data: edgeData, isLoading: isEdgesLoading } = useGetEdgeListQuery()
  const [deleteEdge, { isLoading: isDeleting }] = useDeleteEdgeMutation()

  const [searchText, setSearchText] = useState('')
  const [selectedVenue, setSelectedVenue] = useState<Venue | undefined>(
    undefined
  )
  const [manuallyExpandedClusterKeys, setManuallyExpandedClusterKeys] =
    useState<string[]>([])
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const handleSearchChange = (value: string) => {
    setSearchText(value)
    setSelectedRowKeys([])
  }

  const handleVenueChange = (venue?: Venue) => {
    setSelectedVenue(venue)
    setSelectedRowKeys([])
  }

  const hasActiveFilter = Boolean(searchText.trim() || selectedVenue)

  const clusterTreeData = useMemo<ClusterTableRow[]>(
    () =>
      buildClusterEdgeTree({
        clusters: clusterData?.list ?? [],
        edges: edgeData?.list ?? [],
        searchText,
        selectedVenue,
      }),
    [clusterData, edgeData, searchText, selectedVenue]
  )

  const expandedClusterRowKeys = hasActiveFilter
    ? clusterTreeData.map((cluster) => cluster.rowKey)
    : manuallyExpandedClusterKeys

  const expandedClusterRowKeySet = new Set(expandedClusterRowKeys)
  const selectedRowKeySet = new Set(selectedRowKeys)

  const expandedVisibleEdges = clusterTreeData
    .filter((cluster) => expandedClusterRowKeySet.has(cluster.rowKey))
    .flatMap((cluster) => cluster.children)

  const selectedEdges = expandedVisibleEdges.filter((item) =>
    selectedRowKeySet.has(item.rowKey)
  )

  const areAllExpandedEdgesSelected =
    expandedVisibleEdges.length > 0 &&
    expandedVisibleEdges.every((item) => selectedRowKeySet.has(item.rowKey))

  const hasPartiallySelectedExpandedEdges =
    expandedVisibleEdges.some((item) => selectedRowKeySet.has(item.rowKey)) &&
    !areAllExpandedEdgesSelected

  const handleToggleSelectAll = (checked: boolean) => {
    setSelectedRowKeys(
      checked ? expandedVisibleEdges.map((item) => item.rowKey) : []
    )
  }

  const handleEditClick = () => {
    if (selectedEdges.length !== 1) {
      return
    }
    history.push(getEdgeUpdatePath(selectedEdges[0].edgeId))
  }

  const handleDeleteClick = () => {
    if (selectedEdges.length === 0) {
      return
    }
    setIsDeleteModalVisible(true)
  }

  const handleConfirmDelete = async () => {
    try {
      const edgeIds = selectedEdges.map((item) => item.edgeId)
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

  const columns: ColumnsType<EdgeTableRow> = [
    {
      title: 'RUCKUS Edge',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: EdgeTableRow) =>
        record.rowType === 'cluster' ? (
          name
        ) : (
          <Link to={getEdgeDetailsPath(record.edgeId)}>{name}</Link>
        ),
    },
    {
      title: 'Cluster Status',
      key: 'clusterStatus',
      render: (_value: unknown, record: EdgeTableRow) =>
        record.rowType === 'cluster'
          ? (CLUSTER_STATUS_LABEL_MAP[record.clusterStatus] ??
            record.clusterStatus)
          : null,
    },
    {
      title: 'Node Status',
      key: 'status',
      render: (_value: unknown, record: EdgeTableRow) => {
        if (record.rowType === 'cluster') {
          return null
        }
        const badge =
          STATUS_BADGE_MAP[record.status] ??
          STATUS_BADGE_MAP[EdgeStatus.UNKNOWN]
        return <Badge status={badge.status} text={badge.text} />
      },
    },
    {
      title: 'Venue',
      key: 'venue',
      render: (_value: unknown, record: EdgeTableRow) =>
        record.rowType === 'edge' ? record.venue : null,
    },
    {
      title: 'Model',
      key: 'model',
      render: (_value: unknown, record: EdgeTableRow) =>
        record.rowType === 'edge' ? record.model : null,
    },
    {
      title: 'Serial Number',
      key: 'serialNumber',
      render: (_value: unknown, record: EdgeTableRow) =>
        record.rowType === 'edge' ? record.serialNumber : null,
    },
    {
      title: 'IP Address',
      key: 'ip',
      render: (_value: unknown, record: EdgeTableRow) =>
        record.rowType === 'edge' ? record.ip : null,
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

      <TableActionBar
        selectedCount={selectedEdges.length}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <Spin spinning={isClustersLoading || isEdgesLoading || isDeleting}>
        <Table<EdgeTableRow>
          rowKey="rowKey"
          columns={columns}
          dataSource={clusterTreeData}
          pagination={DEFAULT_TABLE_PAGINATION}
          indentSize={24}
          scroll={{ x: 'max-content' }}
          expandable={{
            expandedRowKeys: expandedClusterRowKeys,
            onExpand: (expanded, record) => {
              setManuallyExpandedClusterKeys((prev) =>
                expanded
                  ? [...prev, record.rowKey]
                  : prev.filter((key) => key !== record.rowKey)
              )
              if (!expanded && record.rowType === 'cluster') {
                const childKeys = new Set(
                  record.children.map((item) => item.rowKey)
                )
                setSelectedRowKeys((prev) =>
                  prev.filter((key) => !childKeys.has(key))
                )
              }
            },
            expandIcon: ({ expanded, onExpand, record }) => {
              if (record.rowType !== 'cluster' || record.children.length === 0) {
                return <ExpandSpacer aria-hidden="true" />
              }
              return (
                <ExpandButton
                  type="button"
                  aria-label={
                    expanded
                      ? `Collapse ${record.name}`
                      : `Expand ${record.name}`
                  }
                  onClick={(event) => onExpand(record, event)}
                >
                  {expanded ? '-' : '+'}
                </ExpandButton>
              )
            },
          }}
          rowSelection={{
            checkStrictly: true,
            hideSelectAll: expandedVisibleEdges.length === 0,
            columnTitle:
              expandedVisibleEdges.length > 0 ? (
                <Checkbox
                  aria-label="Select all"
                  checked={areAllExpandedEdgesSelected}
                  indeterminate={hasPartiallySelectedExpandedEdges}
                  onChange={(event) =>
                    handleToggleSelectAll(event.target.checked)
                  }
                />
              ) : undefined,
            selectedRowKeys,
            onChange: (keys) => {
              const validEdgeKeys = keys
                .map(String)
                .filter((key) => key.startsWith('edge:'))
              setSelectedRowKeys(validEdgeKeys)
            },
            getCheckboxProps: (record) => ({
              disabled: record.rowType === 'cluster',
            }),
            renderCell: (_checked, record, _index, originNode) =>
              record.rowType === 'cluster' ? null : originNode,
          }}
        />
      </Spin>

      <DeleteConfirmModal
        isVisible={isDeleteModalVisible}
        itemLabel={selectedEdges.length === 1 ? 'edge' : 'edges'}
        itemNames={selectedEdges.map((item) => item.name)}
        isDeleting={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </TableWrapper>
  )
}

export default EdgeTable
