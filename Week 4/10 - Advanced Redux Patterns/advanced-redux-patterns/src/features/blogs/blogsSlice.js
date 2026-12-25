import { createAsyncThunk } from '@reduxjs/toolkit'
import { createEntitySlice } from '../shared/createEntitySlice.js'

export const fetchBlogs = createAsyncThunk(
  'blogs/fetchBlogs',
  async (_, { rejectWithValue }) => {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts')

    if (!response.ok) {
      return rejectWithValue(`Could not load posts (${response.status}).`)
    }

    const blogs = await response.json()

    if (!Array.isArray(blogs)) {
      return rejectWithValue('The server returned an invalid posts response.')
    }

    return blogs
  },
)

const blogsFeature = createEntitySlice({
  name: 'blogs',
  extraReducers: (builder, adapter) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        adapter.setAll(state, action.payload)
        state.status = 'succeeded'
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload ?? action.error.message
      })
  },
})

export const {
  entityAdded: blogAdded,
  entityUpdated: blogUpdated,
  entityRemoved: blogRemoved,
  entitiesCleared: blogsCleared,
} = blogsFeature.actions

export const {
  selectAll: selectAllBlogs,
  selectById: selectBlogById,
  selectEntities: selectBlogEntities,
  selectIds: selectBlogIds,
  selectTotal: selectBlogCount,
} = blogsFeature.selectors

export default blogsFeature.reducer