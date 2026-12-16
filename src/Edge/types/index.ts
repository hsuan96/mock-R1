export interface PageResult<T> {
  list: T[];
  total: number;
}

export enum Venue {
  Taipei = 'Taipei',
  Taichung = 'Taichung',
  KaohSiung = 'KaohSiung',
}

export enum EdgeStatus {
  UP = 'up',
  DOWN = 'down',
  UNKNOWN = 'unknown',
}

export enum EdgePortType {
  WAN = 'wan',
  LAN = 'lan',
}

export enum EdgeLagStatus {
  UP = 'up',
  DOWN = 'down',
  UNKNOWN = 'unknown',
}

export enum EdgeClusterStatus {
  SINGLE_NODE = 'singleNode',
  READY = 'ready',
  DISCONNECTED = 'disconnected'
}

export interface EdgeCluster {
  clusterId: string
  name: string
  status: EdgeClusterStatus
}

export interface Edge {
  edgeId: string
  clusterId: string
  venue: Venue
  name: string
  serialNumber: number
  description: string
  status: EdgeStatus
  model: string
  ip: string
}

// Note: 這個通常定義在form同一個檔案裡
export interface EdgeFormValues {
  venue: Venue
  clusterId: string
  name: string
  serialNumber: string
  description?: string
}

export interface EdgeLag {
  edgeId: string
  lagId: string
  name: string
  description: string
  portType: EdgePortType
  status: EdgeLagStatus
  macAddress: string
  ipAddress: string
}

export interface EdgeLagFormValues {
  name: string
  description?: string
  portType: EdgePortType
  status: EdgeLagStatus
  macAddress: string
  ipAddress: string
}
