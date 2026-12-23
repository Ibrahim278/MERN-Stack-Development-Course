# Redux Setup

This Vite + React project demonstrates the basic setup for using Redux Toolkit
and React-Redux in a React application. It implements a small counter so you can
follow state from the store to the UI and back through dispatched actions.

## What this project covers

- Creating a Redux store with Redux Toolkit's `configureStore`.
- Defining a feature slice with `createSlice`, initial state, and reducer
  functions.
- Wrapping the React application in React-Redux's `<Provider>`.
- Reading store state with `useSelector`.
- Dispatching generated actions with `useDispatch`.
- Updating the counter with increment and decrement buttons.

## Project structure

```text
src/
├── app/
│   └── store.js                 # Configures the Redux store and reducer map
├── features/
│   └── counter/
│       └── counterSlice.js      # Counter state, reducers, and action creators
├── App.jsx                      # UI connected to Redux
└── main.jsx                     # React entry point and Redux Provider
```

## Redux data flow in this example

1. `counterSlice.js` defines the `counter` slice with an initial `value` of
   `0`, plus `increment` and `decrement` reducer functions.
2. `createSlice` generates action creators from those reducers.
3. `store.js` registers the slice reducer under the `counter` key, making its
   state available as `state.counter`.
4. `main.jsx` wraps `<App />` in `<Provider store={store}>`, allowing
   React-Redux hooks to access the store.
5. `App.jsx` reads `state.counter.value` with `useSelector`. When a button is
   clicked, it dispatches the corresponding action; Redux updates the state and
   React renders the new count.

The reducer uses mutation-like syntax (`state.value += 1`) supported by Redux
Toolkit. Toolkit uses Immer to produce immutable state updates; do not mutate
Redux state directly outside of slice reducers.

## Run the project

Run these commands from the `redux-setup` directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use **Increase** and **Decrease** to see
Redux state updates in the interface.

## Project checks

Run from the same directory:

```bash
npm run lint
npm run build
```

## Dependencies

- [`@reduxjs/toolkit`](https://www.npmjs.com/package/@reduxjs/toolkit) provides
  the store and slice utilities.
- [`react-redux`](https://www.npmjs.com/package/react-redux) connects React
  components to the Redux store.

Use the scoped package name `@reduxjs/toolkit` when installing Redux Toolkit.
