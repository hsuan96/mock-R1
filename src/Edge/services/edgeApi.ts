import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'
import { ApiTag } from '../../constants'
import { type Edge, EdgeStatus, type PageResult, Venue } from '../types'
import edgesMockData from './mock/edge.json'

let mockEdgeList = [...edgesMockData.data]
let tempIndex = 0
const VALID_VENUES = [Venue.Taipei, Venue.Taichung, Venue.KaohSiung]

export const edgeApi = createApi({
  reducerPath: 'edgeApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: [ApiTag.EDGE],
  endpoints: (builder) => ({
    getEdgeList: builder.query<PageResult<Edge>, void>({
      async queryFn() {
        return {
          data: {
            list: mockEdgeList as Edge[],
            total: mockEdgeList.length,
          },
        }
      },
      providesTags: [ApiTag.EDGE],
    }),
    getEdge: builder.query<Edge, string>({
      async queryFn(id) {
        const edge = mockEdgeList.find((item) => item.edgeId === id)

        if (!edge) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            },
          }
        }

        return { data: edge as Edge }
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
        if (!params.edgeId || !VALID_VENUES.includes(params.venue)) {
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

        mockEdgeList = mockEdgeList.map((item) =>
          item.edgeId === params.edgeId ? { ...item, ...params } : item
        )
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE],
    }),
    deleteEdge: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(ids) {
        mockEdgeList = mockEdgeList.filter(
          (edge) => !ids.includes(edge.edgeId)
        )
        return { data: { success: true } }
      },
      invalidatesTags: [ApiTag.EDGE],
    }),
  }),
})

export const {
  useGetEdgeQuery,
  useGetEdgeListQuery,
  useLazyGetEdgeQuery,
  useLazyGetEdgeListQuery,
  useCreateEdgeMutation,
  useUpdateEdgeMutation,
  useDeleteEdgeMutation,
} = edgeApi
