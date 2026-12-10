import { useState } from 'react'
import { Badge, Modal, Table } from 'antd'
import type { ColumnsType, TablePaginationConfig } from 'antd/lib/table'
import styled from 'styled-components'
import { type EdgeLag, EdgeLagStatus, EdgePortType } from '../../types'

export interface EdgeLagTableProps {
  dataSource: EdgeLag[]
  loading?: boolean
  pagination?: false | TablePaginationConfig
  onEdit?: (record: EdgeLag) => void
  onDelete?: (records: EdgeLag[]) => void
}

const LAG_STATUS_BADGE_MAP: Record<
  EdgeLagStatus,
  { status: 'success' | 'error' | 'default'; text: string }
> = {
  [EdgeLagStatus.UP]: { status: 'success', text: 'Up' },
  [EdgeLagStatus.DOWN]: { status: 'error', text: 'Down' },
  [EdgeLagStatus.UNKNOWN]: { status: 'default', text: 'Unknown' },
}

const PORT_TYPE_LABEL_MAP: Record<EdgePortType, string> = {
  [EdgePortType.WAN]: 'WAN',
  [EdgePortType.LAN]: 'LAN',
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

export function EdgeLagTable({
  dataSource,
  loading = false,
  pagination = { pageSize: 10 },
  onEdit,
  onDelete,
}: EdgeLagTableProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)

  const selectedRecords = dataSource.filter((item) =>
    selectedRowKeys.includes(item.lagId)
  )

  const handleEditClick = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    if (onEdit) {
      onEdit(selectedRecords[0])
    }
  }

  const handleDeleteClick = () => {
    if (selectedRecords.length === 0) {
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

  const columns: ColumnsType<EdgeLag> = [
    {
      title: 'LAG Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: EdgeLagStatus) => {
        const badge =
          LAG_STATUS_BADGE_MAP[status] ??
          LAG_STATUS_BADGE_MAP[EdgeLagStatus.UNKNOWN]
        return <Badge status={badge.status} text={badge.text} />
      },
    },
    {
      title: 'Port Type',
      dataIndex: 'portType',
      key: 'portType',
      render: (portType: EdgePortType) =>
        PORT_TYPE_LABEL_MAP[portType] ?? portType,
    },
    {
      title: 'Interface MAC',
      dataIndex: 'macAddress',
      key: 'macAddress',
    },
    {
      title: 'IP Address',
      dataIndex: 'ipAddress',
      key: 'ipAddress',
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
          <ActionButton
            type="button"
            $variant="delete"
            onClick={handleDeleteClick}
          >
            Delete
          </ActionButton>
        </ActionBar>
      )}
      <Table<EdgeLag>
        rowKey="lagId"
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
          Are you sure you want to delete the selected{' '}
          {selectedRecords.length === 1 ? 'LAG' : 'LAGs'} (
          {selectedRecords.map((item) => item.name).join(', ')})?
        </p>
      </Modal>
    </TableWrapper>
  )
}

export default EdgeLagTable
