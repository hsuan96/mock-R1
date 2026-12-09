import { configureStore } from '@reduxjs/toolkit';
import { edgeApi } from '../Edge/services/index';

export const store = configureStore({
  reducer: {
    [edgeApi.reducerPath]: edgeApi.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(edgeApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
