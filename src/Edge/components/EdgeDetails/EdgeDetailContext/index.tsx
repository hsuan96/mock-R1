import { createContext, type ReactNode, useContext } from 'react'
import { Button, Result, Spin } from 'antd'
import { useHistory } from 'react-router-dom'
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
      <Result
        status="404"
        title="Edge not found"
        extra={
          <Button
            type="primary"
            onClick={() => history.push(EdgeRoutePath.LIST)}
          >
            Back to RUCKUS Edges
          </Button>
        }
      />
    )
  }

  return (
    <EdgeDetailContext.Provider value={edge}>
      {children}
    </EdgeDetailContext.Provider>
  )
}

export function useEdgeDetail(): Edge {
  const edge = useContext(EdgeDetailContext)
  if (!edge) {
    throw new Error('useEdgeDetail must be used within an EdgeDetailProvider')
  }
  return edge
}
