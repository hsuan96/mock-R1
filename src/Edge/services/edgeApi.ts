import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { ApiTag } from '../../constants'
import {
  type Edge,
  type EdgeLag,
  type EdgeCluster,
  type PageResult,
  EdgeLagStatus,
  EdgePortType,
  EdgeStatus,
  Venue,
} from '../types'
import edgeClustersMockData from './mock/edgeCluster.json'
import edgesMockData from './mock/edge.json'
import lagMockData from './mock/lags.json'

let mockEdgeList = [...edgesMockData.data] as Edge[]
let mockLagList = [...lagMockData.data] as EdgeLag[]
const mockEdgeClusters = [...edgeClustersMockData.data] as EdgeCluster[]
let tempIndex = 0
const VALID_VENUES = [Venue.Taipei, Venue.Taichung, Venue.KaohSiung]
const VALID_PORT_TYPES = [EdgePortType.LAN, EdgePortType.WAN]

export const edgeApi = createApi({
  reducerPath: 'edgeApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: [ApiTag.EDGE, ApiTag.EDGE_LAG],
  endpoints: (builder) => ({
    getEdgeClusterList: builder.query<PageResult<EdgeCluster>, void>({
      async queryFn() {
        return {
          data: {
            list: mockEdgeClusters,
            total: mockEdgeClusters.length
          }
        }
      }
    }),
    getEdgeList: builder.query<PageResult<Edge>, void>({
      async queryFn() {
        return {
          data: {
            list: mockEdgeList,
            total: mockEdgeList.length,
          },
        }
      },
      providesTags: [ApiTag.EDGE],
    }),
    getEdge: builder.query<Edge, string>({
      async queryFn(edgeId) {
        const edge = mockEdgeList.find((item) => item.edgeId === edgeId)

        if (!edge) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            },
          }
        }

        return { data: edge }
      },
      providesTags: [ApiTag.EDGE],
    }),
    createEdge: builder.mutation<
      { success: boolean },
      Omit<Edge, 'edgeId' | 'status'>
    >({
      async queryFn(params) {
        if (!params || !params.venue || !VALID_VENUES.includes(params.venue)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            },
          }
        }

        mockEdgeList = [
          ...mockEdgeList,
          {
            ...params,
            edgeId: tempIndex.toString(),
            clusterId: params.clusterId || mockEdgeClusters[3].clusterId,
            status: EdgeStatus.UP,
          },
        ]

        tempIndex++

        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE],
    }),
    updateEdge: builder.mutation<
      { success: boolean },
      Omit<Edge, 'status'>
    >({
      async queryFn(params) {
        if (!params.edgeId) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            },
          }
        }

        if (!VALID_VENUES.includes(params.venue)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            },
          }
        }

        const exists = mockEdgeList.some(
          (item) => item.edgeId === params.edgeId
        )
        if (!exists) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            },
          }
        }

        mockEdgeList = mockEdgeList.map((edge) => {
          if (edge.edgeId !== params.edgeId) return edge
          return {
            edgeId: edge.edgeId,
            clusterId: edge.clusterId,
            status: edge.status,
            name: params.name ?? edge.name,
            venue: params.venue ?? edge.venue,
            serialNumber: params.serialNumber ?? edge.serialNumber,
            description: params.description ?? edge.description,
            model: params.model ?? edge.model,
            ip: params.ip ?? edge.ip
          }
        })
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE],
    }),
    deleteEdge: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(edgeIds) {
        mockEdgeList = mockEdgeList.filter(
          (edge) => !edgeIds.includes(edge.edgeId)
        )
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE],
    }),
    getLagList: builder.query<PageResult<EdgeLag>, string>({
      async queryFn(edgeId) {
        const edge = mockEdgeList.find((item) => item.edgeId === edgeId)

        if (!edge) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            },
          }
        }

        const lags = mockLagList.filter((lag) => lag.edgeId === edgeId)
        return {
          data: {
            list: lags,
            total: lags.length,
          },
        }
      },
      providesTags: [ApiTag.EDGE_LAG],
    }),
    createLag: builder.mutation<
      { success: boolean },
      Omit<EdgeLag, 'lagId' | 'status'>
    >({
      async queryFn(params) {
        if (
          !params ||
          !params.edgeId ||
          !VALID_PORT_TYPES.includes(params.portType)
        ) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            },
          }
        }

        mockLagList = [
          ...mockLagList,
          {
            ...params,
            lagId: tempIndex.toString(),
            status: EdgeLagStatus.UP,
          },
        ]

        tempIndex++

        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE_LAG],
    }),
    updateLag: builder.mutation<
      { success: boolean },
      Omit<EdgeLag, 'edgeId' | 'status'>
    >({
      async queryFn(params) {
        if (!params.lagId) {
          return {
            error: {
              status: 404,
              data: { message: 'Lag not found' },
            },
          }
        }

        if (!VALID_PORT_TYPES.includes(params.portType)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            },
          }
        }

        const exists = mockLagList.some((item) => item.lagId === params.lagId)
        if (!exists) {
          return {
            error: {
              status: 404,
              data: { message: 'Lag not found' },
            },
          }
        }

        mockLagList = mockLagList.map((lag) => {
          if (lag.lagId !== params.lagId) return lag
          return {
            edgeId: lag.edgeId,
            lagId: lag.lagId,
            status: lag.status,
            name: params.name ?? lag.name,
            description: params.description ?? lag.description,
            portType: params.portType ?? lag.portType,
            macAddress: params.macAddress ?? lag.macAddress,
            ipAddress: params.ipAddress ?? lag.ipAddress,
          }
        })
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE_LAG],
    }),
    deleteLags: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(lagIds) {
        mockLagList = mockLagList.filter((lag) => !lagIds.includes(lag.lagId))
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE_LAG],
    }),
  }),
})

export const {
  useGetEdgeClusterListQuery,
  useGetEdgeQuery,
  useGetEdgeListQuery,
  useLazyGetEdgeQuery,
  useLazyGetEdgeListQuery,
  useCreateEdgeMutation,
  useUpdateEdgeMutation,
  useDeleteEdgeMutation,
  useGetLagListQuery,
  useCreateLagMutation,
  useUpdateLagMutation,
  useDeleteLagsMutation,
} = edgeApi
