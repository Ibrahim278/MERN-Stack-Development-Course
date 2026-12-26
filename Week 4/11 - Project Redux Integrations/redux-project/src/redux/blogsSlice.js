import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    {
      id: 'ai-workflows',
      title: 'AI works best when it fits the workflow',
      author: 'Ibrahim Irfan',
      category: 'AI',
      content:
        'AI tools can help with research, brainstorming, and repetitive tasks, but useful results still need human judgment. Check important claims, review generated code, and avoid sharing private information with tools unless their data policies allow it.',
      createdAt: '2026-12-20T10:00:00.000Z',
      likes: 18,
      likedByMe: false,
    },
    {
      id: 'pro-display-xdr',
      title: 'Where the Pro Display XDR fits in a Mac setup',
      author: 'Ibrahim Irfan',
      category: 'Apple',
      content:
        'Apple’s Pro Display XDR is a 6K reference display for demanding creative work. Before adding one to a Mac desk, consider the apps you use, color and HDR requirements, available space, connectivity, and the total cost of the setup.',
      createdAt: '2026-12-16T10:00:00.000Z',
      likes: 11,
      likedByMe: false,
    },
    {
      id: 'mac-development',
      title: 'Choosing a Mac for development and local AI',
      author: 'Ibrahim Irfan',
      category: 'Developer Tools',
      content:
        'Start with the work you actually plan to do: your editor, build tools, containers, and whether you need to run AI models locally. Compare memory, storage, ports, battery life, and display needs against that workflow instead of choosing by a spec sheet alone.',
      createdAt: '2026-12-10T10:00:00.000Z',
      likes: 9,
      likedByMe: false,
    },
  ],
}

const blogsSlice = createSlice({
  name: 'blogs',
  initialState,
  reducers: {
    postAdded(state, action) {
      state.items.unshift(action.payload)
    },
    postUpdated(state, action) {
      const post = state.items.find(({ id }) => id === action.payload.id)
      if (post) {
        Object.assign(post, action.payload.changes)
      }
    },
    postLikeToggled(state, action) {
      const post = state.items.find(({ id }) => id === action.payload)
      if (post) {
        post.likes += post.likedByMe ? -1 : 1
        post.likedByMe = !post.likedByMe
      }
    },
    postDeleted(state, action) {
      state.items = state.items.filter(({ id }) => id !== action.payload)
    },
  },
})

export const { postAdded, postUpdated, postLikeToggled, postDeleted } =
  blogsSlice.actions

export default blogsSlice.reducer