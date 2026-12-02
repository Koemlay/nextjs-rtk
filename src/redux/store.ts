import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './features/counter/counterSlice'
import { cartSlice } from './features/cart/cartSlice'
import { ecommerceApi } from './service/ecommerce'
import { getDefaultAutoSelectFamily } from 'net'

export const makeStore = () => {
  return configureStore({
    reducer: {
      [counterSlice.reducerPath]: counterSlice.reducer,
      [cartSlice.reducerPath]: cartSlice.reducer,
      [ecommerceApi.reducerPath]: ecommerceApi.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().
    concat(ecommerceApi.middleware)

  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']