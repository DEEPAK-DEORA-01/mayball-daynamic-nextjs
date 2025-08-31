import { configureStore } from '@reduxjs/toolkit'
import  loginSlice  from './loginslice'
import  CartSlice  from './cartslice'

export const store = configureStore({
  reducer: {

    login: loginSlice,
    cartbox: CartSlice

  },
})    