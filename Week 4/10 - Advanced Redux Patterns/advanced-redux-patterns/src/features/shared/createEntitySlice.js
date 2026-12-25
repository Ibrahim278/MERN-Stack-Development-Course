import { createEntityAdapter, createSlice } from '@reduxjs/toolkit'

export function createEntitySlice({ name, extraReducers }) {
  const adapter = createEntityAdapter()
  const slice = createSlice({
    name,
    initialState: adapter.getInitialState({
      status: 'idle',
      error: null,
    }),
    reducers: {
      entityAdded: adapter.addOne,
      entityUpdated: adapter.updateOne,
      entityRemoved: adapter.removeOne,
      entitiesCleared: adapter.removeAll,
    },
    extraReducers: (builder) => extraReducers(builder, adapter),
  })

  return {
    actions: slice.actions,
    reducer: slice.reducer,
    selectors: adapter.getSelectors((state) => state[name]),
  }
}
