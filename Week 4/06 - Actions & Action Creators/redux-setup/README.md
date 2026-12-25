# Redux Actions and Action Creators

This Vite + React project demonstrates Redux actions and action creators with
Redux Toolkit and React-Redux. It extends a small counter so that you can compare
actions with no payload, actions with a payload, and the generated action
objects dispatched by Redux Toolkit.

## What this project covers

- Creating a Redux store with Redux Toolkit's `configureStore`.
- Defining a feature slice with `createSlice`, initial state, and reducer
  functions.
- Generating action creators from slice reducer functions.
- Dispatching actions with and without a `payload`.
- Updating the counter by a value entered in the UI.
- Replacing the current counter state from an action payload.
- Resetting slice state through a generated action creator.
- Wrapping the React application in React-Redux's `<Provider>`.
- Reading store state with `useSelector`.
- Dispatching generated actions with `useDispatch`.
- Updating the counter with increment, decrement, amount, and reset buttons.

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

An action is a plain object that describes an event. Redux Toolkit's
`createSlice` automatically generates action creator functions for each reducer
key. For example:

```js
increment() // { type: 'counter/increment' }
addTen() // { type: 'counter/addTen' }
incrementByAmount(5) // { type: 'counter/incrementByAmount', payload: 5 }
setValue(10) // { type: 'counter/setValue', payload: 10 }
reset() // { type: 'counter/reset' }
```

The action `type` identifies how the reducer should process the action. A
`payload` carries event data that the reducer needs. Redux Toolkit builds both
parts for you, so the application normally calls action creators instead of
constructing plain action objects manually.

The counter reducers do the following:

- `increment` adds `1` and does not use a payload.
- `addTen` adds `10` and does not use a payload.
- `decrement` subtracts `1` and does not use a payload.
- `incrementByAmount(state, action)` adds `action.payload`.
- `setValue(state, action)` replaces the current value with `action.payload`.
- `reset` sets `state.value` back to `0`.

1. `counterSlice.js` defines the `counter` slice with an initial `value` of
   `0`, plus reducer functions for incrementing, decrementing, changing the
   value by an amount, setting a specific value, and resetting.
2. `createSlice` generates `increment`, `addTen`, `decrement`,
   `incrementByAmount`, `setValue`, and `reset` action creators.
3. `store.js` registers the slice reducer under the `counter` key, making its
   state available as `state.counter`.
4. `main.jsx` wraps `<App />` in `<Provider store={store}>`, allowing
   React-Redux hooks to access the store.
5. `App.jsx` reads `state.counter.value` with `useSelector`. When a button is
   clicked, it dispatches the corresponding action creator. Redux passes the
   action to the counter reducer, updates the state, and React renders the new
   count.

For example, dispatching a payload-bearing action in a component looks like
this:

```jsx
dispatch(incrementByAmount(5))
```

The generated action is `{ type: 'counter/incrementByAmount', payload: 5 }`.
The reducer reads `action.payload` and adds that value to the current count.

## What reducers do

A reducer is the state-transition logic for Redux. It receives the current
state and an action, then determines the next state. For example, the
`incrementByAmount` action carries a number in its payload, and its reducer adds
that number to the current counter value. `setValue` uses a payload too, but
replaces the current value instead.

Reducers should be predictable: the same state and action should produce the
same next state. They should not make network requests, update the DOM, or
depend on random values or the current time. Those side effects belong outside
reducers.

Redux Toolkit uses Immer, so slice reducers may use mutation-like syntax such
as `state.value += action.payload`. Immer turns these changes into immutable
state updates. Do not mutate Redux state directly outside slice reducers.

## Run the project

Run these commands from the `redux-setup` directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Use **Increase**, **Add 10**, **Decrease**,
**Reset**, **Add Amount**, and **Set Count** to compare different reducer
transitions and action payloads.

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
