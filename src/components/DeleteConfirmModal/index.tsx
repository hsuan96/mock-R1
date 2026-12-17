import { Modal } from 'antd'

interface DeleteConfirmModalProps {
  isVisible: boolean
  itemLabel: string
  itemNames: string[]
  isDeleting?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteConfirmModal({
  isVisible,
  itemLabel,
  itemNames,
  isDeleting = false,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  return (
    <Modal
      title="Confirm Deletion"
      visible={isVisible}
      destroyOnClose
      okText="Delete"
      okButtonProps={{ danger: true }}
      cancelText="Cancel"
      confirmLoading={isDeleting}
      onOk={onConfirm}
      onCancel={onCancel}
    >
      <p>
        Are you sure you want to delete the selected {itemLabel} (
        {itemNames.join(', ')})?
      </p>
    </Modal>
  )
}

export default DeleteConfirmModal
