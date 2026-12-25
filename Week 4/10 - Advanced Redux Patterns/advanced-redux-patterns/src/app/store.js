import { configureStore } from '@reduxjs/toolkit'
import blogsReducer from '../features/blogs/blogsSlice.js'
import usersReducer from '../features/users/usersSlice.js'

export const store = configureStore({
  reducer: {
    users: usersReducer,
    blogs: blogsReducer,
  },
})