// Note: 可考慮把檔名改為 config.ts 
// 不會侷限在table
import type { TablePaginationConfig } from 'antd/lib/table'

export const DEFAULT_TABLE_PAGINATION: TablePaginationConfig = {
  pageSize: 10,
}