# Advanced Redux Patterns: Normalized State

This React + Redux Toolkit lesson loads users and blog posts from
JSONPlaceholder. The data is stored in normalized entity tables, and post
cards look up author entities by ID. The app demonstrates normalization,
reusable slice logic, focused `useSelector` subscriptions, `useMemo` for
derived filtering, and async request state.

## Normalizing Redux state

Nested or duplicated state becomes difficult to update consistently. For
example, storing a complete author object inside every post duplicates user
data: changing a user's name would require updating each copied object.

Normalized state stores each entity once in a table keyed by ID and uses IDs
for relationships. Redux Toolkit's `createEntityAdapter` uses this shape:

```js
{
  ids: [1, 2],
  entities: {
    1: { id: 1, name: 'Ada' },
    2: { id: 2, name: 'Lin' },
  },
}
```

In this project the store separates users and blogs:

```js
{
  users: { ids, entities, status, error },
  blogs: { ids, entities, status, error },
}
```

Each blog has a `userId` reference, rather than a copied user record. This
avoids duplicate data and makes updates by ID simple. The user and blog
entities remain normalized independently if either list is loaded first.

## Entity adapters and selectors

`createEntityAdapter` provides reducer helpers such as `setAll`, `addOne`,
`updateOne`, and `removeOne`, plus selectors such as `selectAll`,
`selectById`, `selectEntities`, `selectIds`, and `selectTotal`. In
`usersSlice.js` and `blogsSlice.js`, the fulfilled async-thunk handlers call
`setAll` to replace the relevant table with the fetched entities.

Adapter selectors are created against their state location:

```js
export const {
  selectAll: selectAllUsers,
  selectById: selectUserById,
} = usersFeature.selectors
```

## Avoiding duplication and unnecessary renders

Avoid storing the same information in multiple places. Each blog stores its
`userId`, not a copy of the user's name or email. `BlogCard` selects the blog
and its author by ID, so a user update has one source of truth. The search
query is local UI state, and the matching post IDs are calculated from the
normalized entities instead of being copied into another Redux field.

`useSelector` subscribes a component to the value returned by its selector.
React-Redux compares that result with strict reference equality (`===`) by
default. Selecting stable entity references and primitives means unrelated
store changes need not re-render the subscriber. Avoid selectors that create a
new array or object on every call unless they are memoized.

The app separates `UserSection`, `BlogSection`, and memoized `BlogCard`
components. Each section selects only its relevant data, and each card selects
just one blog and its author:

```jsx
const blog = useSelector((state) => selectBlogById(state, blogId))
const author = useSelector((state) =>
  blog ? selectUserById(state, blog.userId) : undefined,
)
```

`BlogSection` uses `useMemo` to filter visible IDs when the post data or search
query changes:

```jsx
const visibleBlogIds = useMemo(() => {
  const normalizedQuery = query.trim().toLowerCase()
  return blogIds.filter((id) => {
    const blog = blogEntities[id]
    return `${blog.title} ${blog.body}`.toLowerCase().includes(normalizedQuery)
  })
}, [blogEntities, blogIds, query])
```

This keeps derived search results out of Redux state and avoids repeating the
filter calculation on renders where its inputs are unchanged. `useMemo` is a
performance optimization, not a correctness requirement; use it when the
calculation or stable result reference is useful, and include every reactive
dependency.

## Reusable entity slices

Users and blogs are different features, but both need the same normalized
entity behaviors: add one entity, update one by ID, remove one by ID, clear the
collection, and select normalized entities. Instead of repeating this setup,
`src/features/shared/createEntitySlice.js` is a small slice factory. It creates
an entity adapter, standard initial request state, common CRUD reducers, and
adapter selectors for the supplied slice name.

Each feature calls the factory with its own name and request-specific reducers:

```js
const usersFeature = createEntitySlice({
  name: 'users',
  extraReducers: (builder, adapter) => {
    builder.addCase(fetchUsers.fulfilled, (state, action) => {
      adapter.setAll(state, action.payload)
      state.status = 'succeeded'
    })
  },
})
```

The factory keeps common entity operations consistent while the user and blog
slices retain ownership of their distinct async thunks and lifecycle handling.
The `name` also namespaces generated action types, so `userAdded` and
`blogAdded` are separate actions even though both come from the shared
`entityAdded` reducer.

Feature slices export domain-named action creators and selectors from the
factory. For example, a component can use the generated actions for a local
entity change:

```js
dispatch(userAdded({ id: 11, name: 'New user', email: 'new@example.com' }))
dispatch(blogUpdated({ id: 1, changes: { title: 'Revised title' } }))
dispatch(blogRemoved(1))
```

Use a factory when multiple slices genuinely share stable behavior. Keep
feature-specific rules, validation, and side effects in their feature slices
or thunks rather than turning the factory into a configurable framework.

## Async data and request state

`fetchUsers` and `fetchBlogs` are `createAsyncThunk` operations. Each slice
tracks its own `status` (`idle`, `loading`, `succeeded`, or `failed`) and
`error`, then handles the thunk's `pending`, `fulfilled`, and `rejected`
actions in `extraReducers`. Request status stays alongside that feature's
entities but separate from the entity records themselves.

Use **Load users** and **Load posts** independently. Posts show author names
when the matching user is available; if posts load first, the selector uses a
temporary “Unknown user” label. Once users load, the selector derives the
authors again without duplicating them in post state.

## Project structure

```text
src/
├── app/
│   └── store.js                  # Combines users and blogs reducers
├── features/
│   ├── shared/
│   │   └── createEntitySlice.js  # Shared adapter, CRUD reducers, selectors
│   ├── users/usersSlice.js       # Normalized users and fetch thunk
│   └── blogs/blogsSlice.js       # Normalized posts and joined selector
├── App.jsx                       # Loads and displays both entity collections
└── main.jsx                      # Provides the store to React
```

`main.jsx` wraps the application in React-Redux's `<Provider>`. The UI uses
`useDispatch` to start requests and `useSelector` to read entity selectors,
request statuses, and the derived blog-author view.

## Run and validate

From the `advanced-redux-patterns` directory:

```bash
npm install
npm run dev
npm run lint
npm run build
```

The sample requests require an internet connection to
`jsonplaceholder.typicode.com`.

## Dependencies

- [`@reduxjs/toolkit`](https://www.npmjs.com/package/@reduxjs/toolkit) provides
  `configureStore`, `createAsyncThunk`, and `createEntityAdapter`.
- [`react-redux`](https://www.npmjs.com/package/react-redux) provides
  `<Provider>` and the `useDispatch` and `useSelector` Hooks.
