import { createContext, type ReactNode, useContext } from 'react'
import { Spin } from 'antd'
import { useHistory } from 'react-router-dom'
import { NotFoundResult } from '../../../../components'
import { EdgeRoutePath } from '../../../routes'
import { useGetEdgeQuery } from '../../../services'
import { type Edge } from '../../../types'

export const EdgeDetailContext = createContext<Edge | undefined>(undefined)

interface EdgeDetailProviderProps {
  edgeId: string
  children: ReactNode
}

export function EdgeDetailProvider({
  edgeId,
  children,
}: EdgeDetailProviderProps) {
  const history = useHistory()
  const { data: edge, isLoading, isError } = useGetEdgeQuery(edgeId, {
    skip: !edgeId,
  })

  if (isLoading) {
    return <Spin />
  }

  if (isError || !edge) {
    return (
      <NotFoundResult
        title="Edge not found"
        backText="Back to RUCKUS Edges"
        onBack={() => history.push(EdgeRoutePath.LIST)}
      />
    )
  }

  return (
    <EdgeDetailContext.Provider value={edge}>
      {children}
    </EdgeDetailContext.Provider>
  )
}

export function useEdgeDetailContext(): Edge {
  const edge = useContext(EdgeDetailContext)
  if (!edge) {
    throw new Error(
      'useEdgeDetailContext must be used within an EdgeDetailProvider'
    )
  }
  return edge
}
