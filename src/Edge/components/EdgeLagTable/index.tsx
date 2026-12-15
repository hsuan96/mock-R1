import { useMemo, useState } from 'react'
import { Badge, Button, message, Modal, Spin, Table } from 'antd'
import type { ColumnsType } from 'antd/lib/table'
import { DEFAULT_TABLE_PAGINATION } from '../../../constants'
import {
  useCreateLagMutation,
  useDeleteLagsMutation,
  useGetLagListQuery,
  useUpdateLagMutation,
} from '../../services'
import {
  type EdgeLag,
  type EdgeLagFormValues,
  EdgeLagStatus,
  EdgePortType,
} from '../../types'
import { getApiErrorMessage } from '../../utils'
import { EdgeLagDrawer } from '../EdgeLagDrawer'
import {
  ActionBar,
  ActionButton,
  LagHeaderActions,
  SelectionCount,
  TableWrapper,
} from './components'

export interface EdgeLagTableProps {
  edgeId: string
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

// Note: 目前僅於 OverviewTab 使用，故將 LAG CRUD、Add LAG 與 EdgeLagDrawer 內聚於此，僅接收 edgeId 以維持高內聚與精簡 props
export function EdgeLagTable({ edgeId }: EdgeLagTableProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
  const [isDrawerVisible, setIsDrawerVisible] = useState(false)
  const [editingLag, setEditingLag] = useState<EdgeLag | undefined>(undefined)

  const { data, isLoading } = useGetLagListQuery(edgeId, { skip: !edgeId })
  const [createLag] = useCreateLagMutation()
  const [updateLag] = useUpdateLagMutation()
  const [deleteLags, { isLoading: isDeleting }] = useDeleteLagsMutation()

  const lags = data?.list ?? []
  const selectedRecords = lags.filter((item) =>
    selectedRowKeys.includes(item.lagId)
  )

  const handleOpenAddLag = () => {
    setEditingLag(undefined)
    setIsDrawerVisible(true)
  }

  const handleOpenEditLag = () => {
    if (selectedRecords.length !== 1) {
      return
    }
    setEditingLag(selectedRecords[0])
    setIsDrawerVisible(true)
  }

  const handleCloseDrawer = () => {
    setIsDrawerVisible(false)
    setEditingLag(undefined)
  }

  const handleSaveLag = async (values: EdgeLagFormValues) => {
    const trimmedDescription = values.description?.trim() ?? ''

    try {
      if (editingLag) {
        await updateLag({
          lagId: editingLag.lagId,
          name: values.name.trim(),
          description: trimmedDescription,
          portType: values.portType,
          macAddress: values.macAddress.trim(),
          ipAddress: values.ipAddress.trim(),
        }).unwrap()
        message.success('LAG updated successfully')
      } else {
        await createLag({
          edgeId,
          name: values.name.trim(),
          description: trimmedDescription,
          portType: values.portType,
          macAddress: values.macAddress.trim(),
          ipAddress: values.ipAddress.trim(),
        }).unwrap()
        message.success('LAG created successfully')
      }
      handleCloseDrawer()
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to save LAG'))
      throw error
    }
  }

  const handleDeleteClick = () => {
    if (selectedRecords.length === 0) {
      return
    }
    setIsDeleteModalVisible(true)
  }

  const handleConfirmDelete = async () => {
    try {
      const lagIds = selectedRecords.map((item) => item.lagId)
      await deleteLags(lagIds).unwrap()
      message.success('LAG deleted successfully')
      setSelectedRowKeys([])
      setIsDeleteModalVisible(false)
    } catch (error) {
      message.error(getApiErrorMessage(error, 'Failed to delete LAG'))
    }
  }

  const handleCancelDelete = () => {
    setIsDeleteModalVisible(false)
  }

  const drawerInitialValues = useMemo<Partial<EdgeLagFormValues> | undefined>(
    () =>
      editingLag
        ? {
            name: editingLag.name,
            description: editingLag.description,
            portType: editingLag.portType,
            status: editingLag.status,
            macAddress: editingLag.macAddress,
            ipAddress: editingLag.ipAddress,
          }
        : undefined,
    [editingLag]
  )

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
      <LagHeaderActions>
        <Button type="link" onClick={handleOpenAddLag}>
          Add LAG
        </Button>
      </LagHeaderActions>

      {selectedRecords.length > 0 && (
        <ActionBar>
          <SelectionCount>{selectedRecords.length} selected</SelectionCount>
          {selectedRecords.length === 1 && (
            <ActionButton
              type="button"
              $variant="edit"
              onClick={handleOpenEditLag}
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
        <Table<EdgeLag>
          rowKey="lagId"
          columns={columns}
          dataSource={lags}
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
          {selectedRecords.length === 1 ? 'LAG' : 'LAGs'} (
          {selectedRecords.map((item) => item.name).join(', ')})?
        </p>
      </Modal>

      <EdgeLagDrawer
        isVisible={isDrawerVisible}
        initialValues={drawerInitialValues}
        onSubmit={handleSaveLag}
        onCancel={handleCloseDrawer}
      />
    </TableWrapper>
  )
}

export default EdgeLagTable
