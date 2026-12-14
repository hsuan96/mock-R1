import { type Edge, type EdgeFormValues } from '../../../Edge/types'

export const buildEdgeFormValues = (edge: Edge): EdgeFormValues => ({
  venue: edge.venue,
  cluster: edge.cluster,
  name: edge.name,
  serialNumber: String(edge.serialNumber),
  description: edge.description,
})

export const buildUpdateEdgePayload = (
  edgeId: string,
  values: EdgeFormValues
): Omit<Edge, 'status'> => {
  const trimmedCluster = values.cluster?.trim()
  return {
    edgeId,
    venue: values.venue,
    ...(trimmedCluster ? { cluster: trimmedCluster } : {}),
    name: values.name.trim(),
    serialNumber: Number(values.serialNumber),
    description: values.description?.trim() ?? '',
  }
}
