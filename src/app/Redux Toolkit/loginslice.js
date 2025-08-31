import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  islogin: true,
  isWishlist: false,
}

export const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    login: (state) => {
      state.islogin = true,
      state.isWishlist = true
    },
    register: (state) => {
     state.islogin = true,
      state.isWishlist = true
    },
    logout: (state, action) => {
     state.islogin = false,
      state.isWishlist = false
    },
  },
})

// Action creators are generated for each case reducer function
export const { login, register, logout } = loginSlice.actions

export default loginSlice.reducer