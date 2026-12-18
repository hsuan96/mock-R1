import { type EdgeFormValues } from '../../../Edge/components'
import { type Edge } from '../../../Edge/types'

const EDGE_MODELS = ['E144', 'E114'] as const

const getRandomOctet = (): number => Math.floor(Math.random() * 254) + 1

const generateRandomModel = (): string =>
  EDGE_MODELS[Math.floor(Math.random() * EDGE_MODELS.length)]

const generateRandomIp = (): string =>
  `192.168.${getRandomOctet()}.${getRandomOctet()}`

export const buildCreateEdgePayload = (
  values: EdgeFormValues
): Omit<Edge, 'edgeId' | 'status'> => ({
  venue: values.venue,
  clusterId: values.clusterId,
  name: values.name.trim(),
  serialNumber: Number(values.serialNumber),
  description: values.description?.trim() ?? '',
  model: generateRandomModel(),
  ip: generateRandomIp(),
})
