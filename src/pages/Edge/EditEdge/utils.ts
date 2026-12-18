import { type EdgeFormValues } from '../../../Edge/components'
import { type Edge } from '../../../Edge/types'

export const buildEdgeFormValues = (edge: Edge): EdgeFormValues => ({
  venue: edge.venue,
  clusterId: edge.clusterId,
  name: edge.name,
  serialNumber: String(edge.serialNumber),
  description: edge.description,
})

export const buildUpdateEdgePayload = (
  edge: Pick<Edge, 'edgeId' | 'clusterId' | 'model' | 'ip'>,
  values: EdgeFormValues
): Omit<Edge, 'status'> => ({
  edgeId: edge.edgeId,
  clusterId: edge.clusterId,
  venue: values.venue,
  name: values.name.trim(),
  serialNumber: Number(values.serialNumber),
  description: values.description?.trim() ?? '',
  model: edge.model,
  ip: edge.ip,
})
