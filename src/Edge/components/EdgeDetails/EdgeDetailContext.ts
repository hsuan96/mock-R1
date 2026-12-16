import { createContext } from 'react'
import { type Edge } from '../../types'

export const EdgeDetailContext = createContext<Edge | undefined>(undefined)
