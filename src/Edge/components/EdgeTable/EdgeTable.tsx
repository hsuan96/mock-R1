import { useState } from 'react'
import { Badge, Modal, Table } from 'antd'
import type { ColumnsType, TablePaginationConfig } from 'antd/lib/table'
import { generatePath, Link, useHistory } from 'react-router-dom'
import styled from 'styled-components'
import { RoutePath } from '../../../constants'
import { type Edge, EdgeStatus } from '../../types'

export interface EdgeTableProps {
  dataSource: Edge[]
  loading?: boolean
  pagination?: false | TablePaginationConfig
  getNameLink?: (record: Edge) => string
  onEdit?: (record: Edge) => void
  onDelete?: (records: Edge[]) => void
}

const STATUS_BADGE_MAP: Record<
  EdgeStatus,
  { status: 'success' | 'error' | 'default'; text: string }
> = {
  [EdgeStatus.UP]: { status: 'success', text: 'Operational' },
  [EdgeStatus.DOWN]: { status: 'error', text: 'Down' },
  [EdgeStatus.UNKNOWN]: { status: 'default', text: 'Unknown' },
}

const TableWrapper = styled.div`
  width: 100%;
`

const ActionBar = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 8px 12px;
  margin-bottom: 12px;
  background-color: #fafafa;
  border: 1px solid #f0f0f0;
  border-radius: 4px;
`

const SelectionCount = styled.span`
  font-size: 14px;
  color: rgba(0, 0, 0, 0.65);
`

const ActionButton = styled.button<{ $variant: 'edit' | 'delete' }>`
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
// Note: props 有值得討論的空間
export function EdgeTable({
  dataSource,
  loading = false,
  pagination = { pageSize: 10 },
  getNameLink,
  onEdit,
  onDelete,
}: EdgeTableProps) {
  const history = useHistory()
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const selectedRecords = dataSource.filter((item) =>
    selectedRowKeys.includes(item.edgeId)
  )

  const handleEditClick = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    const target = selectedRecords[0]
    if (onEdit) {
      onEdit(target)
      return
    }
    history.push(generatePath(RoutePath.EDGE_UPDATE, { edgeId: target.edgeId }))
  }

  const handleDeleteClick = () => {
    if (selectedRecords.length <= 1) {
      return
    }
    setIsDeleteModalVisible(true)
  }

  const handleConfirmDelete = () => {
    if (onDelete) {
      onDelete(selectedRecords)
    }
    setSelectedRowKeys([])
    setIsDeleteModalVisible(false)
  }

  const handleCancelDelete = () => {
    setIsDeleteModalVisible(false)
  }

  const columns: ColumnsType<Edge> = [
    {
      title: 'RUCKUS Edge',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: Edge) => {
        const targetPath = getNameLink
          ? getNameLink(record)
          : generatePath(RoutePath.EDGE_DETAILS, { edgeId: record.edgeId })
        return <Link to={targetPath}>{name}</Link>
      },
    },
    {
      title: 'Edge Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: EdgeStatus) => {
        const badge = STATUS_BADGE_MAP[status] ?? STATUS_BADGE_MAP[EdgeStatus.UNKNOWN]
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
          {selectedRecords.length > 1 && (
            <ActionButton
              type="button"
              $variant="delete"
              onClick={handleDeleteClick}
            >
              Delete
            </ActionButton>
          )}
        </ActionBar>
      )}
      <Table<Edge>
        rowKey="edgeId"
        loading={loading}
        columns={columns}
        dataSource={dataSource}
        pagination={pagination}
        rowSelection={{
          selectedRowKeys,
          onChange: (keys) => setSelectedRowKeys(keys.map(String)),
        }}
      />
      <Modal
        title="Confirm Deletion"
        visible={isDeleteModalVisible}
        okText="Delete"
        okButtonProps={{ danger: true }}
        cancelText="Cancel"
        onOk={handleConfirmDelete}
        onCancel={handleCancelDelete}
      >
        <p>
          Are you sure you want to delete the selected edges (
          {selectedRecords.map((item) => item.name).join(', ')})?
        </p>
      </Modal>
    </TableWrapper>
  )
}

export default EdgeTable
