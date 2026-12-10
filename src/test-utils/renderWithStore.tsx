import { configureStore } from '@reduxjs/toolkit'
import { type ReactElement } from 'react'
import { Provider } from 'react-redux'
import { render } from '@testing-library/react'
import { edgeApi } from '../Edge/services'

export const createTestStore = () =>
  configureStore({
    reducer: {
      [edgeApi.reducerPath]: edgeApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(edgeApi.middleware),
  })

export const renderWithStore = (ui: ReactElement) => {
  const store = createTestStore()
  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  }
}
