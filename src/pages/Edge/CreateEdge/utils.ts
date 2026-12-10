import { type Edge, type EdgeFormValues } from '../../../Edge/types'

export const buildCreateEdgePayload = (
  values: EdgeFormValues
): Omit<Edge, 'edgeId' | 'status'> => {
  const trimmedCluster = values.cluster?.trim()
  return {
    venue: values.venue,
    ...(trimmedCluster ? { cluster: trimmedCluster } : {}),
    name: values.name.trim(),
    serialNumber: Number(values.serialNumber),
    description: values.description?.trim() ?? '',
  }
}
