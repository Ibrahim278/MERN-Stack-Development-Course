import { configureStore } from '@reduxjs/toolkit'
import usersReducer from '../features/users/usersSlice.js'

export const actionTypeLogger = () => (next) => (action) => {
  if (import.meta.env.DEV && typeof action.type === 'string') {
    console.info('[Redux action]', action.type)
  }

  return next(action)
}

export const store = configureStore({
  reducer: {
    users: usersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(actionTypeLogger),
})