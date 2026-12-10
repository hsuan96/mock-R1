import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { type PageResult, type Edge, Venue, EdgeStatus, type EdgeLag, EdgePortType, EdgeLagStatus } from '../types'
import edgesMockData from './mock/edge.json'
import lagMockData from './mock/lags.json'

let mockEdgeList = [...edgesMockData.data] as Edge[]
let mockLagList = [...lagMockData.data] as EdgeLag[]
let tempIndex = 0
const venues = [
  Venue.Taipei,
  Venue.Taichung,
  Venue.KaohSiung
]
const portTypes = [
  EdgePortType.LAN,
  EdgePortType.WAN
]

export const edgeApi = createApi({
  reducerPath: 'edgeApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Edge', 'EdgeLag'],
  endpoints: (builder) => ({
    getEdgeList: builder.query<PageResult<Edge>, void>({
      async queryFn() {
        return ({
          data: {
            list: mockEdgeList as Edge[],
            total: mockEdgeList.length
          }
        })
      },
      providesTags: ['Edge'],
    }),
    getEdge: builder.query<Edge, string>({
      async queryFn(edgeId) {
        const edge = mockEdgeList.find((edge) => edge.edgeId === edgeId)

        if (!edge) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            }
          }
        }

        return { data: edge as Edge }
      },
      providesTags: ['Edge'],
    }),
    createEdge: builder.mutation<{ success: boolean }, Omit<Edge, 'edgeId' | 'status'>>({
      async queryFn(params) {
        if (!params || !params.venue || !venues.includes(params.venue)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            }
          }
        }

        mockEdgeList = [
          ...mockEdgeList,
          {
            ...params,
            edgeId: tempIndex.toString(),
            status: EdgeStatus.UP
          }
        ]

        tempIndex++

        return { data: { success: true } }
      },
      invalidatesTags: ['Edge']
    }),
    updateEdge: builder.mutation<{ success: boolean }, Omit<Edge, 'status'>>({
      async queryFn(params) {
        if (!params.edgeId) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            }
          }
        }

        if (!venues.includes(params.venue)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            }
          }
        }

        mockEdgeList = mockEdgeList.map((edge) => {
          if (edge.edgeId !== params.edgeId) return edge
          return {
            edgeId: edge.edgeId,
            status: edge.status,
            name: params.name ?? edge.name,
            venue: params.venue ?? edge.venue,
            cluster: params.cluster ?? edge.cluster,
            serialNumber: params.serialNumber ?? edge.serialNumber,
            description: params.description ?? edge.description,
          }
        })
        return { data: { success: true } }
      },
      invalidatesTags: ['Edge']
    }),
    delelteEdges: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(edgeIds) {
        mockEdgeList = mockEdgeList.filter((edge) => !edgeIds.includes(edge.edgeId))
        return { data: { success: true } };
      },
      invalidatesTags: ['Edge']
    }),
    getLagList: builder.query<PageResult<EdgeLag>, string>({
      async queryFn(edgeId) {
        const edge = mockEdgeList.find((edge) => edge.edgeId === edgeId)

        if (!edge) {
          console.log('api error', edge)
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            }
          }
        }

        const lags = mockLagList.filter((lag) => lag.edgeId === edgeId)
        return {
          data: {
            list: lags,
            total: lags.length
          }
        }
      },
      providesTags: ['EdgeLag'],
    }),
    createLag: builder.mutation<{ success: boolean }, Omit<EdgeLag, 'lagId' | 'status'>>({
      async queryFn(params) {
        if (!params || !params.edgeId || !portTypes.includes(params.portType)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            }
          }
        }

        mockLagList = [
          ...mockLagList,
          {
            ...params,
            lagId: tempIndex.toString(),
            status: EdgeLagStatus.UP
          }
        ]

        tempIndex++

        return { data: { success: true } }
      },
      invalidatesTags: ['EdgeLag']
    }),
    updateLag: builder.mutation<{ success: boolean }, Omit<EdgeLag, 'edgeId' | 'status'>>({
      async queryFn(params) {
        if (!params.lagId) {
          return {
            error: {
              status: 404,
              data: { message: 'Lag not found' },
            }
          }
        }

        if (!portTypes.includes(params.portType)) {
          return {
            error: {
              status: 400,
              data: { message: 'Bad Request' },
            }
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
            ipAddress: params.ipAddress ?? lag.ipAddress
          }
        })
        return { data: { success: true } }
      },
      invalidatesTags: ['EdgeLag']
    }),
    delelteLags: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(lagIds) {
        mockLagList = mockLagList.filter((lag) => !lagIds.includes(lag.lagId))
        return { data: { success: true } };
      },
      invalidatesTags: ['EdgeLag']
    }),
  }),
});

export const {
  useGetEdgeQuery,
  useGetEdgeListQuery,
  useLazyGetEdgeQuery,
  useLazyGetEdgeListQuery,
  useCreateEdgeMutation,
  useUpdateEdgeMutation,
  useDelelteEdgesMutation,
  useGetLagListQuery,
  useCreateLagMutation,
  useUpdateLagMutation,
  useDelelteLagsMutation
} = edgeApi;
