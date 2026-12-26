import { configureStore } from '@reduxjs/toolkit'
import blogsReducer from './blogsSlice.js'

export const store = configureStore({
  reducer: {
    blogs: blogsReducer,
  },
})