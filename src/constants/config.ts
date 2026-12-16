// Note: 集中管理全域預設設定（由 table.ts 更名，避免侷限於單一元件）
import type { TablePaginationConfig } from 'antd/lib/table'

export enum ThemeColor {
  PRIMARY = '#ec7211',
  PRIMARY_HOVER = '#d9630d',
  PRIMARY_ACTIVE = '#c25408',
  SUCCESS = '#2db84d',
  TEXT_PRIMARY = 'rgba(0, 0, 0, 0.85)',
}

export const DEFAULT_TABLE_PAGINATION: TablePaginationConfig = {
  pageSize: 10,
}

