import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
}

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment(state) {
      state.value += 1
    },
    addTen(state) {
      state.value += 10
    },
    decrement(state) {
      state.value -= 1
    },
    incrementByAmount(state, action) {
      state.value += action.payload
    },
    setValue(state, action) {
      state.value = action.payload
    },
    reset(state) {
      state.value = 0
    },
  },
})

export const {
  addTen,
  decrement,
  increment,
  incrementByAmount,
  reset,
  setValue,
} = counterSlice.actions
export default counterSlice.reducer