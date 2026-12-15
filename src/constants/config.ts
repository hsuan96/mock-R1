// Note: 集中管理全域預設設定（由 table.ts 更名，避免侷限於單一元件）
import type { TablePaginationConfig } from 'antd/lib/table'

export const DEFAULT_TABLE_PAGINATION: TablePaginationConfig = {
  pageSize: 10,
}
