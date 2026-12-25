# Redux Reducers: Blog Posts

This Vite + React project demonstrates Redux Toolkit reducers through a small
blog app. Write a post with the form, then like, edit, or delete it. Each
interaction dispatches an action that the `blogs` reducer applies to the Redux
store.

## What this project covers

- Configuring a Redux store with `configureStore`.
- Creating a feature slice with `createSlice`.
- Using reducer functions to add, update, like, and remove blog posts.
- Generating action creators from slice reducers.
- Reading the blog collection with `useSelector`.
- Dispatching actions from a React form and post controls with `useDispatch`.
- Using Redux Toolkit's Immer support for immutable updates.

## Project structure

```text
src/
├── app/
│   └── store.js                  # Registers the blogs reducer
├── features/
│   └── blogs/
│       └── blogSlice.js          # Blog state, reducers, and action creators
├── App.jsx                       # Blog form and post list
└── main.jsx                      # React entry point and Redux Provider
```

## How reducers update the blog state

The store holds an array of blog objects. Each post has an `id`, `title`,
`author`, `content`, and `likes` value. `createSlice` generates action creators
from the reducer names:

```js
addBlog({ id, title, author, content })
updateBlog({ id, changes: { title, content } })
likeBlog(id)
deleteBlog(id)
```

When a component dispatches one of these actions, Redux sends the action and
current state to the matching reducer:

1. `addBlog` appends a post and initializes its likes to `0`.
2. `updateBlog` applies the supplied changes to the post with the matching ID.
3. `likeBlog` increments that post's like count.
4. `deleteBlog` returns a collection without the selected post.

Reducers describe state transitions. They should be predictable and must not
perform side effects such as generating IDs, making network requests, or
changing the DOM. This app generates a post ID in the form handler before
dispatching `addBlog`.

The slice reducers use mutation-like syntax such as `state.push(...)`.
Redux Toolkit uses Immer to turn those changes into immutable state updates.
This syntax is only supported inside Redux Toolkit reducers; do not modify the
store state directly in components.

The store registers the reducer under the `blogs` key, so components select the
array with `state.blogs`. React-Redux's `<Provider>` makes the store available
to the app.

## Run the project

Run these commands from the `reducers` directory:

```bash
npm install
npm run dev
```

Use the form to publish a post. Like, edit, or delete posts to see the
corresponding reducer update the list.

## Project checks

```bash
npm run lint
npm run build
```

## Dependencies

- [`@reduxjs/toolkit`](https://www.npmjs.com/package/@reduxjs/toolkit) provides
  the store and slice utilities.
- [`react-redux`](https://www.npmjs.com/package/react-redux) connects React
  components to the Redux store.
