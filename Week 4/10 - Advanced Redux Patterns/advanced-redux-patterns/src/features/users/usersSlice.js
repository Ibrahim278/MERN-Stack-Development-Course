import { createAsyncThunk } from '@reduxjs/toolkit'
import { createEntitySlice } from '../shared/createEntitySlice.js'

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')

    if (!response.ok) {
      return rejectWithValue(`Could not load users (${response.status}).`)
    }

    const users = await response.json()

    if (!Array.isArray(users)) {
      return rejectWithValue('The server returned an invalid users response.')
    }

    return users
  },
)

const usersFeature = createEntitySlice({
  name: 'users',
  extraReducers: (builder, adapter) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        adapter.setAll(state, action.payload)
        state.status = 'succeeded'
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message
      })
  },
})

export const {
  entityAdded: userAdded,
  entityUpdated: userUpdated,
  entityRemoved: userRemoved,
  entitiesCleared: usersCleared,
} = usersFeature.actions

export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
  selectEntities: selectUserEntities,
  selectIds: selectUserIds,
  selectTotal: selectUserCount,
} = usersFeature.selectors

export default usersFeature.reducer