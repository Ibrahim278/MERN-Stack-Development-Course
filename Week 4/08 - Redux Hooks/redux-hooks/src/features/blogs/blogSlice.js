import { createSlice } from '@reduxjs/toolkit'

const initialState = []

export const blogSlice = createSlice({
  name: 'blogs',
  initialState,
  reducers: {
    addBlog(state, action) {
      state.push({
        ...action.payload,
        likes: action.payload.likes ?? 0,
      })
    },
    updateBlog(state, action) {
      const { id, changes } = action.payload
      const blog = state.find((item) => item.id === id)

      if (blog) {
        Object.assign(blog, changes)
      }
    },
    deleteBlog(state, action) {
      return state.filter((blog) => blog.id !== action.payload)
    },
    likeBlog(state, action) {
      const blog = state.find((item) => item.id === action.payload)

      if (blog) {
        blog.likes = (blog.likes ?? 0) + 1
      }
    },
  },
})

export const { addBlog, updateBlog, deleteBlog, likeBlog } = blogSlice.actions

export const selectBlogs = (state) => state.blogs
export const selectBlogCount = (state) => state.blogs.length

export default blogSlice.reducer