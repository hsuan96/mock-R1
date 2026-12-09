import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { type PageResult, type Edge, Venue, EdgeStatus } from '../types'
import edgesMockData from './mock/edge.json'

let mockEdgeList = [...edgesMockData.data]
let tempIndex = 0
const venues = [
  Venue.Taipei,
  Venue.Taichung,
  Venue.KaohSiung
]

export const edgeApi = createApi({
  reducerPath: 'edgeApi',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Edge'],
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
      async queryFn(id) {
        const edge = mockEdgeList.find((edge) => edge.edgeId === id)
        
        if (!edge) {
          console.log('api error', edge)
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            }
        }}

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
        }}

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
    }),
    updateEdge: builder.mutation<{ success: boolean }, Omit<Edge, 'status'>>({
      async queryFn(params) {
        if (!params.edgeId || !venues.includes(params.venue)) {
          return {
            error: {
              status: 404,
              data: { message: 'Edge not found' },
            }
        }}

        mockEdgeList = mockEdgeList.map((item) =>
          item.edgeId === params.edgeId
            ? { ...item, ...params }
            : item
        )
        return { data: { success: true } }
      },
    }),
    delelteEdge: builder.mutation<{ success: boolean }, string[]>({
      async queryFn(ids) {
        mockEdgeList = mockEdgeList.filter((edge) => !ids.includes(edge.edgeId))
        return { data: { success: true } };
      },
    })
  }),
});

export const {
  useGetEdgeQuery,
  useGetEdgeListQuery,
  useLazyGetEdgeQuery,
  useLazyGetEdgeListQuery,
  useCreateEdgeMutation,
  useUpdateEdgeMutation,
  useDelelteEdgeMutation
} = edgeApi;
