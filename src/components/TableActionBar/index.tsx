import { ActionBarContainer, ActionButton, SelectionCount } from './components'

interface TableActionBarProps {
  selectedCount: number
  onEdit?: () => void
  onDelete?: () => void
}

export function TableActionBar({
  selectedCount,
  onEdit,
  onDelete,
}: TableActionBarProps) {
  if (selectedCount === 0) {
    return null
  }

  return (
    <ActionBarContainer>
      <SelectionCount>{selectedCount} selected</SelectionCount>
      {selectedCount === 1 && onEdit && (
        <ActionButton type="button" $variant="edit" onClick={onEdit}>
          Edit
        </ActionButton>
      )}
      {onDelete && (
        <ActionButton type="button" $variant="delete" onClick={onDelete}>
          Delete
        </ActionButton>
      )}
    </ActionBarContainer>
  )
}

export default TableActionBar
