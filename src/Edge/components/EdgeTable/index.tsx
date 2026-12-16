import { useMemo, useState } from 'react'
import { Badge, message, Modal, Select, Spin, Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import { Link, useHistory } from 'react-router-dom'
import { DEFAULT_TABLE_PAGINATION } from '../../../constants'
import { getEdgeDetailsPath, getEdgeUpdatePath } from '../../routes'
import {
  useDeleteEdgeMutation,
  useGetEdgeClusterListQuery,
  useGetEdgeListQuery,
} from '../../services'
import {
  type Edge,
  EdgeClusterStatus,
  EdgeStatus,
  Venue,
} from '../../types'
import { getApiErrorMessage } from '../../utils'
import {
  ActionBar,
  ActionButton,
  ExpandButton,
  ExpandSpacer,
  FilterContainer,
  SearchInput,
  SelectionCount,
  TableWrapper,
  VenueSelect,
} from './components'

interface EdgeTableChildRow extends Edge {
  rowKey: string
  rowType: 'edge'
}

interface ClusterTableRow {
  rowKey: string
  rowType: 'cluster'
  clusterId: string
  name: string
  clusterStatus: EdgeClusterStatus
  children: EdgeTableChildRow[]
}

type EdgeTableRow = ClusterTableRow | EdgeTableChildRow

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
  const [manualExpandedRowKeys, setManualExpandedRowKeys] = useState<string[]>(
    []
  )
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const handleSearchChange = (value: string) => {
    setSearchText(value)
  }

  const handleVenueChange = (venue?: Venue) => {
    setSelectedVenue(venue)
  }

  const isFiltering = Boolean(searchText.trim() || selectedVenue)

  const treeData = useMemo<ClusterTableRow[]>(() => {
    const clusters = clusterData?.list ?? []
    const edges = edgeData?.list ?? []
    const normalizedSearch = searchText.trim().toLowerCase()

    return clusters.reduce<ClusterTableRow[]>((acc, cluster) => {
      const clusterEdges = edges.filter(
        (edge) => edge.clusterId === cluster.clusterId
      )
      const venueMatchedEdges = selectedVenue
        ? clusterEdges.filter((edge) => edge.venue === selectedVenue)
        : clusterEdges

      const clusterNameMatches =
        Boolean(normalizedSearch) &&
        cluster.name.toLowerCase().includes(normalizedSearch)

      const matchingEdges = normalizedSearch
        ? clusterNameMatches
          ? venueMatchedEdges
          : venueMatchedEdges.filter(
              (edge) =>
                edge.name.toLowerCase().includes(normalizedSearch) ||
                String(edge.serialNumber).includes(normalizedSearch)
            )
        : venueMatchedEdges

      if (matchingEdges.length === 0) {
        return acc
      }

      acc.push({
        rowKey: `cluster:${cluster.clusterId}`,
        rowType: 'cluster',
        clusterId: cluster.clusterId,
        name: cluster.name,
        clusterStatus: cluster.status,
        children: matchingEdges.map((edge) => ({
          ...edge,
          rowKey: `edge:${edge.edgeId}`,
          rowType: 'edge',
        })),
      })

      return acc
    }, [])
  }, [clusterData, edgeData, searchText, selectedVenue])

  const effectiveExpandedRowKeys = useMemo(
    () =>
      isFiltering ? treeData.map((cluster) => cluster.rowKey) : manualExpandedRowKeys,
    [isFiltering, manualExpandedRowKeys, treeData]
  )

  const visibleEdges = useMemo(
    () => treeData.flatMap((cluster) => cluster.children),
    [treeData]
  )

  const selectedRecords = visibleEdges.filter((item) =>
    selectedRowKeys.includes(item.rowKey)
  )

  const handleEditClick = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    history.push(getEdgeUpdatePath(selectedRecords[0].edgeId))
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

      <Spin spinning={isClustersLoading || isEdgesLoading || isDeleting}>
        <Table<EdgeTableRow>
          rowKey="rowKey"
          columns={columns}
          dataSource={treeData}
          pagination={DEFAULT_TABLE_PAGINATION}
          indentSize={24}
          scroll={{ x: 'max-content' }}
          expandable={{
            expandedRowKeys: effectiveExpandedRowKeys,
            onExpand: (expanded, record) => {
              setManualExpandedRowKeys((prev) =>
                expanded
                  ? [...prev, record.rowKey]
                  : prev.filter((key) => key !== record.rowKey)
              )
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
