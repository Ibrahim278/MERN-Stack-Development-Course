# Redux Hooks

This Vite + React project demonstrates the React-Redux Hooks API in a small
blog app. Add, edit, like, or delete posts and follow how components select
state from the Redux store and dispatch actions to update it.

## What are Redux Hooks?

Redux Hooks are React-Redux functions that let function components interact
with a Redux store without `connect`. The app must be rendered under
React-Redux's `<Provider store={store}>`; this is set up in `src/main.jsx`.

Hooks must be called at the top level of a function component or another
custom Hook, not inside conditions, loops, or event handlers.

### `useSelector`

`useSelector(selector)` reads a value from the store and subscribes the
component to updates to that selected value. When the selector result changes,
React-Redux re-renders the component. By default, results are compared with
strict reference equality (`===`), so selectors should return stable values.
Selecting a primitive or an existing state reference is straightforward;
avoid returning a new object or array on every render unless you use a
memoized selector or an equality function.

This project defines selectors next to the blog slice:

```js
export const selectBlogs = (state) => state.blogs
export const selectBlogCount = (state) => state.blogs.length
```

Then components can select either the list or a derived count:

```jsx
const blogs = useSelector(selectBlogs)
const blogCount = useSelector(selectBlogCount)
```

### `useDispatch`

`useDispatch()` returns the store's `dispatch` function. Dispatch generated
action creators from event handlers to request state changes:

```jsx
const dispatch = useDispatch()

<button onClick={() => dispatch(likeBlog(blog.id))}>
  Like
</button>
```

Reducers process the dispatched action and produce the next state. Components
that select affected values are notified and render the updated data. Keep
dispatches in response to events or effects, not in the component's render
body.

### `useStore`

`useStore()` returns the Redux store itself. Most components should use
`useSelector` and `useDispatch` instead. Directly reading `store.getState()`
does **not** subscribe a component to updates, so it is an escape hatch for
special integrations and debugging rather than a replacement for selectors.

Expand **Inspect the Redux store** in the app and choose **Capture current
state** to see a point-in-time store snapshot. Capture it again after changing
posts to refresh the snapshot.

## Project structure

```text
src/
├── app/
│   └── store.js                  # Configures the Redux store
├── features/
│   └── blogs/
│       └── blogSlice.js          # Blog reducers, actions, and selectors
├── App.jsx                       # Uses Redux Hooks in the blog UI
└── main.jsx                      # Provides the store to React
```

## Run the project

Run these commands from the `redux-hooks` directory:

```bash
npm install
npm run dev
```

Use the form and post buttons to create and update Redux state, then inspect
the state snapshot.

## Project checks

```bash
npm run lint
npm run build
```

## Dependencies

- [`react-redux`](https://www.npmjs.com/package/react-redux) provides
  `<Provider>` and the `useSelector`, `useDispatch`, and `useStore` Hooks.
- [`@reduxjs/toolkit`](https://www.npmjs.com/package/@reduxjs/toolkit) provides
  the store and slice utilities used by the example.
