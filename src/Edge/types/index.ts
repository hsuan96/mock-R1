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

export interface Edge {
  edgeId: string
  venue: Venue
  name: string
  serialNumber: number
  description: string
  status: EdgeStatus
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
