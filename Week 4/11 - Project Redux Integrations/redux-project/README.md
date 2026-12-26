# Ibrahim's Tech Journal

A technology blog by Ibrahim Irfan, built with React, Redux Toolkit, and
React-Redux. It covers practical AI, Macs, Apple's Pro Display XDR, developer
tools, and emerging technology while demonstrating how Redux manages posts
across the editor and story feed.

## Run locally

```bash
npm install
npm run dev
```

For a production build and lint check:

```bash
npm run build
npm run lint
```

## Features

- Browse technology posts and search by title, author, topic, or content.
- Publish a post, edit it, toggle its like, or delete it.
- Use responsive layout and labeled controls for mobile and desktop.
- Create posts with Ibrahim Irfan prefilled as the author.

Posts are stored in memory in the Redux store. Changes are shared across the
React components while the app is open, but are not persisted after a page
reload. There is no backend or account system.

The starter posts are authored by Ibrahim Irfan.

## Redux structure

- `src/redux/store.js` creates the store with `configureStore`.
- `src/redux/blogsSlice.js` defines sample posts and the `createSlice`
  reducers: `postAdded`, `postUpdated`, `postLikeToggled`, and `postDeleted`.
- `src/main.jsx` provides the store to the component tree with React-Redux's
  `<Provider>`.
- `src/App.jsx` reads posts with `useSelector` and dispatches actions with
  `useDispatch`. Search text and the editor draft stay local because they are
  temporary UI state.

The reducers use Redux Toolkit's Immer integration, so their update syntax can
look mutative while Redux still produces immutable state updates. IDs and
timestamps are created in the UI layer and passed in action payloads, keeping
reducers deterministic.
