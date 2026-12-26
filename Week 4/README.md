# Week 4 — React Hooks, State Management, and Blog UI

Week 4 builds on React components, props, and state from Week 3. It explores
built-in and custom Hooks, rendering performance, state shared across
components, and a complete responsive blog interface.

## Learning goals

By the end of the week, you should be able to:

- Use `useRef`, `useMemo`, and `useCallback` appropriately.
- Extract reusable behavior into Custom Hooks.
- Explain the difference between local and shared (global) application state.
- Choose between component state, Context, and Redux for shared data.
- Understand when `React.memo` can skip rendering a component.
- Use Redux Toolkit actions, reducers, Hooks, and async thunks to manage shared
  application state.
- Normalize related Redux entities and derive view data without duplicating
  state.
- Trace how state, routing, forms, persistence, and API data work in the blog UI.
- Explain how Node.js and npm support a modern React development workflow.
- Explain how the call stack and event loop schedule asynchronous callbacks.

## Node.js concepts in the React workflow

**Node.js** is a JavaScript runtime built on Chrome's V8 engine. It runs
JavaScript outside a web browser and provides server-side APIs for tasks such
as reading files, working with paths, and creating HTTP servers.

In this week, Node.js mainly runs the development tools: Vite starts the local
development server and builds the frontend assets. The React app itself runs
in the browser. This distinction matters: code that uses browser APIs such as
the DOM or `localStorage` belongs in the browser, while a Node.js backend can
use Node APIs and handle server-side work.

Key concepts you'll see in this workflow:

- **npm and packages:** npm installs project dependencies and runs the scripts
  defined in `package.json`. For example, `npm run dev` starts Vite.
  `package-lock.json` records the resolved dependency versions so installs can
  be reproduced.
- **Modules:** JavaScript files share code through `import` and `export`.
  Packages provide reusable modules that the project can install and import.
- **Asynchronous work:** Node.js uses an event loop to coordinate operations
  such as network and file I/O without blocking while each operation waits.
  Promises and `async`/`await` are common ways to work with those results; see
  the call-stack and event-loop section below for callback ordering.

This week does not build a Node.js API server; it introduces the runtime and
package workflow used by the React projects and by later full-stack work.

## Call stack and event loop

The **call stack** tracks the functions JavaScript is currently executing.
Calling a function pushes a frame onto the stack; returning removes it. Since
the stack is last-in, first-out, a nested function finishes before its caller
continues. Synchronous JavaScript runs to completion: an asynchronous callback
does not interrupt code already on the stack.

The browser provides host APIs for timers, network requests, and user events.
When one of these operations is ready, its callback is queued. The **event
loop** coordinates those queues with the call stack: after the current stack
empties, Promise handlers in the **microtask queue** run before the browser
starts the next **task**, such as a timer callback.

```js
console.log('A: synchronous start')

setTimeout(() => console.log('D: timer task'), 0)
Promise.resolve().then(() => console.log('C: Promise microtask'))

console.log('B: synchronous end')
```

The output is `A: synchronous start`, `B: synchronous end`,
`C: Promise microtask`, then `D: timer task`. The `setTimeout` delay of `0`
does not make its callback immediate; it can run only after the stack is clear
and the browser processes its task. Long synchronous work therefore delays
input handling, painting, and queued callbacks.

These same basic ideas apply in Node.js, although Node.js has its own runtime
APIs and event-loop details. The interactive
[Event Loops lesson](<./12 - Event Loops/event-loops/README.md>) steps through
the call stack and runs this Promise-versus-timer ordering example.

## Lessons

### 1. Built-in Hooks

The examples in `01 - Built-In Hooks` demonstrate three Hooks:

- **`useRef`** keeps a mutable value between renders without triggering a
  render when it changes. It can also refer to a DOM element, such as an input
  to focus. Use state instead when a change should update the displayed UI.
- **`useMemo`** caches the result of a calculation until one of its
  dependencies changes. The example uses it to filter products by a search
  query.
- **`useCallback`** caches a function reference until its dependencies change.
  The example passes a stable save handler to a memoized button and uses a
  functional state updater for a counter.

These are performance and DOM-reference tools, not replacements for ordinary
state or clear code. Include all reactive values used by a memoized calculation
or callback in its dependency list. Add memoization when it solves a measured
problem or prevents meaningful unnecessary work.

### 2. Custom Hooks

A Custom Hook is a JavaScript function named with the `use` prefix that calls
React Hooks to package reusable behavior. It shares **logic**, not a single
state instance: two calls to a stateful Custom Hook have independent state
unless they both connect to a shared store or Context.

The `02 - Custom Hooks` project includes:

- `useCounter` for counter state and actions.
- `useToggle` for independent on/off state.
- `useLocalStorage` for state that is read from and written to browser storage.
- `useTheme` for a simple API to read shared theme state from Context.

Hooks must be called at the top level of React components or other Hooks, not
inside conditions or loops. Keep each Hook focused. Note that **local React
state** and **browser `localStorage`** are different concepts: local state is
owned by a component (or Hook call); `localStorage` persists data in the
browser across page reloads.

### 3. `React.memo`

`React.memo` can skip rendering a component when its props are unchanged
(compared with `Object.is` by default). In `03 - React Memo`, the child receives
`name` and `age`; changing only the parent's unrelated counter leaves those
props unchanged, so React can skip rendering the child.

Memoization is an optimization, not a correctness guarantee. A memoized
component can still render when its own state or consumed Context changes.
New object, array, and function references count as changed props. Avoid
wrapping every component in `memo`; measure or identify unnecessary work first.

### 4. Project: Blog UI

`04 - Project Blog UI` brings the week's React concepts together in **Neural
Notes**, a responsive AI and technology blog interface. Explore:

- Reusable header, hero, article card/list, editor, newsletter, and footer
  components.
- React Router pages for the home feed, writing a post, saved posts, and
  individual articles.
- Search, topic filtering, sorting, and pagination.
- A controlled newsletter form and a blog editor.
- Fetching starter posts from `public/posts.json`, with loading, empty, error,
  retry, and success states.
- A `useLocalStorage` Custom Hook for saved and newly published posts.
- `useMemo` for derived data, `useCallback` for stable handlers, and `React.memo`
  for article cards.
- Focused tests for post creation and filtering.

New posts and saved post IDs live in the current browser's local storage; this
project does not use a backend or account system. The newsletter form is a
front-end demonstration and does not send email.

### 5–10. Redux and advanced state patterns

These lessons progress from a basic store to normalized, reusable Redux
patterns. Each is a separate Vite project with its own dependencies:

| Lesson | Project folder | What to explore |
|---|---|---|
| **5. Redux Setup** | `05 - Redux Setup/redux-setup` | Configure a Redux Toolkit store, wrap the app in React-Redux's `<Provider>`, and connect a counter with `useSelector` and `useDispatch`. |
| **6. Actions & Action Creators** | `06 - Actions & Action Creators/redux-setup` | See `createSlice` generate action creators; dispatch actions with and without payloads, including `addTen`, `incrementByAmount`, and `setValue`. |
| **7. Reducers** | `07 - Reducers/reducers` | Follow blog add, update, like, and delete actions through reducers to the rendered post list. |
| **8. Redux Hooks** | `08 - Redux Hooks/redux-hooks` | Use `useSelector` and `useDispatch` in a blog app; inspect `useStore` as an advanced, non-subscribing escape hatch. |
| **9. Async Logic & Middleware** | `09 - Async Logic & Middleware/async-logic-middleware` | Fetch users with `createAsyncThunk`, handle pending/fulfilled/rejected actions, and observe a development-only action-type logger. |
| **10. Advanced Redux Patterns** | `10 - Advanced Redux Patterns/advanced-redux-patterns` | Normalize users and posts with entity adapters, reuse common slice reducers, select entities by ID, and search with derived state. |

Across these examples, keep canonical data in the store and derive display
values from it. Normalized user and blog records avoid copying author details
into posts; a post stores a `userId` reference. Read only the state a component
needs with `useSelector`. Use memoized selectors or `useMemo` when a derived
calculation or stable reference prevents meaningful repeated work; memoization
is an optimization, not a requirement for correctness.

## State management: local state and global state

**State** is data that can change and affect what the UI displays or how it
behaves.

- **Local state** belongs to one component or a small part of the component
  tree. Examples include an open menu, an input's current value, or a tab
  selection. Use `useState` (or `useReducer` for related, more complex
  transitions) near the components that own and use it.
- **Shared/global state** is needed by multiple distant components or across
  multiple screens. Examples include the current theme, authenticated user,
  or a shopping cart. “Global” usually means shared across a feature or app
  subtree, not that every value should be placed in one giant global store.

Start with the narrowest owner that works. If siblings need the same state,
lift it to their nearest common parent and pass values and event handlers as
props. If prop passing becomes cumbersome or many parts of the app need the
same value, consider Context or a state-management library. Keep temporary UI
details local even when the app has a global store.

## Context vs Redux

Both approaches let components access shared state without passing props
through every intermediate component, but they serve different needs.

| | React Context | Redux (commonly Redux Toolkit) |
|---|---|---|
| **What it is** | A React mechanism for providing a value to descendants. | A predictable state container with a centralized store and explicit update flow. |
| **Good fit** | A few relatively simple values shared within a subtree, such as theme or locale. | Shared state with many updates, complex interactions, or needs for selectors, middleware, and strong debugging tools. |
| **Updates** | A Provider supplies a new value; consumers of that Context update when the value changes. | Components select the state they need and dispatch actions; reducers describe state transitions. |
| **Setup** | Built into React; create a Context and place its Provider above consumers. | Requires Redux Toolkit and React-Redux dependencies, store setup, and a Provider. |
| **Trade-offs** | Simple and dependency-free, but it does not provide reducers, middleware, or a complete store workflow by itself. | More structure and tooling, but adds concepts and setup that can be unnecessary for small apps. |

Context is not automatically a replacement for Redux: Context distributes a
value, while Redux also defines a structured state-update model and ecosystem.
They can be used together. For example, Context can provide a service or
configuration value while Redux manages changing application data.

### Tiny Context example

```jsx
import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext(null)

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const toggleTheme = () => {
    setTheme((current) => current === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

function ThemeButton() {
  const context = useContext(ThemeContext)
  if (context === null) {
    throw new Error('ThemeButton must be used within ThemeProvider')
  }

  return (
    <button type="button" onClick={context.toggleTheme}>
      Theme: {context.theme}
    </button>
  )
}
```

The Custom Hooks lesson implements a similar shared-theme pattern across
`ThemeContext`, `ThemeProvider`, and `useTheme`. For a Redux application, the
equivalent data flow is typically: a component dispatches an action, a reducer
calculates the next store state, and subscribed components select the values
they need. Redux Toolkit is the recommended way to write Redux today; it uses
Immer internally, so reducer code can use its supported mutation-like syntax
while still producing immutable updates.

## Redux fundamentals

Redux provides a centralized state container for application data that changes
over time. It is not a replacement for React state or Context: a Redux store is
usually most useful when several features need the same state or state changes
need a predictable update and debugging model.

The core Redux terms are:

- **Store**: the single object that holds the application state and provides
  dispatching, subscription, and state access.
- **State**: the complete store value. Treat it as read-only and do not modify
  nested objects or arrays directly.
- **Action**: a plain JavaScript object that describes what happened. It normally
  has a `type` and may include a `payload`.
- **Reducer**: a pure function that receives the current state and an action,
  then returns the next state. It must not perform network requests, mutate
  input state, or use unpredictable values such as random numbers.
- **Dispatch**: the process of sending an action to the store.
- **Selector**: a function that reads or derives a value from store state.
- **Slice**: a Redux Toolkit concept that groups one piece of state, its
  reducer functions, and generated action creators.
- **Middleware**: code between dispatch and the reducer. Redux Toolkit's
  asynchronous thunk middleware handles async logic such as API requests.

The Redux data flow is predictable:

1. A component calls a function such as `dispatch(savePost(post))`.
2. The store passes the action and current state to the matching reducer.
3. The reducer calculates and returns immutable next state.
4. React-Redux notifies subscribed components when selected state changes.
5. Components use `useSelector` to read state and `useDispatch` to update it.

### Redux Toolkit example: post state

Redux Toolkit (`@reduxjs/toolkit`) reduces the boilerplate required by original
Redux. The following slice owns a collection of saved post IDs:

```jsx
import { createSlice } from '@reduxjs/toolkit'

const savedPostsSlice = createSlice({
  name: 'savedPosts',
  initialState: [],
  reducers: {
    toggleSaved(state, action) {
      const postId = action.payload
      const index = state.indexOf(postId)

      if (index === -1) {
        state.push(postId)
      } else {
        state.splice(index, 1)
      }
    },
  },
})

export const { toggleSaved } = savedPostsSlice.actions
export default savedPostsSlice.reducer
```

This syntax looks like direct mutation because Redux Toolkit uses Immer to
calculate immutable updates. You must not return an array when using
mutation-like updates in the same case, and the reducer still must not mutate
state from outside the slice.

Create one store and provide it at the root of the React application:

```jsx
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import savedPostsReducer from './savedPostsSlice'

const store = configureStore({
  reducer: {
    savedPosts: savedPostsReducer,
  },
})

function App() {
  return (
    <Provider store={store}>
      {/* application routes and components */}
    </Provider>
  )
}
```

A component then selects and dispatches state:

```jsx
import { useDispatch, useSelector } from 'react-redux'
import { toggleSaved } from './savedPostsSlice'

function BookmarkButton({ postId }) {
  const dispatch = useDispatch()
  const isSaved = useSelector((state) =>
    state.savedPosts.includes(postId),
  )

  return (
    <button type="button" onClick={() => dispatch(toggleSaved(postId))}>
      {isSaved ? 'Remove bookmark' : 'Save post'}
    </button>
  )
}
```

### Selectors and derived state

Use selectors to centralize state lookups instead of duplicating expressions
throughout components:

```jsx
export const selectSavedPosts = (state) => state.savedPosts

export const selectIsSaved = (postId) => (state) =>
  state.savedPosts.includes(postId)
```

For expensive derived values, Redux Toolkit exports `createSelector`, which
memoizes the result until its input selectors return new values. Do not store
data that can be calculated directly from existing state unless caching or
normalization provides a clear benefit.

### Async work

Network requests and other async work generally belong outside reducer
functions. Redux Toolkit provides `createAsyncThunk` for standard
request-status state:

```jsx
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const loadPosts = createAsyncThunk('posts/loadPosts', async () => {
  const response = await fetch('/posts.json')
  if (!response.ok) {
    throw new Error('Could not load posts')
  }
  return response.json()
})

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadPosts.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default postsSlice.reducer
```

The component dispatches `loadPosts()` once at the appropriate lifecycle point
and renders a loading, success, empty, or error state. Keep API retry and
display logic separate from reducer state when possible.

### Common Redux best practices

- Keep state minimal and normalize deeply nested or duplicated collections.
- Use one slice per related feature, rather than a single enormous reducer.
- Keep server/entity data separate from transient UI state such as search text.
- Give actions descriptive, past-tense names such as `posts/postAdded` or
  `cart/itemRemoved`.
- Use `useSelector` to read only the state needed by a component.
- Prefer selectors that return stable references; avoid creating new arrays or
  objects on each selector call unless the result is memoized.
- Use immutable updates; Redux Toolkit handles this safely with Immer.
- Do not dispatch an action just to perform a side effect without representing
  the event or data flow clearly.
- Use Redux DevTools and Redux Toolkit middleware to inspect dispatched actions
  and state changes.

### Quick decision guide

1. Is only one component using the value? Keep it local with `useState`.
2. Do a few related components need it? Lift state to their common parent.
3. Do many descendants need a simple shared value? Consider Context.
4. Is shared state complex, frequently updated, or difficult to trace through
   props and Context? Consider Redux Toolkit.
5. Is the value derived from existing state? Compute it from that state; use
   `useMemo` only if the calculation or referential stability warrants it.

## Run the projects

Each lesson is a separate Vite project with its own dependencies. In a terminal,
change into the desired project directory, then run:

```bash
npm install
npm run dev
```

For example:

```bash
cd "Week 4/02 - Custom Hooks/custom-hooks"
npm install
npm run dev
```

The Redux Hooks project can be started similarly:

```bash
cd "Week 4/08 - Redux Hooks/redux-hooks"
npm install
npm run dev
```

The blog UI also provides tests:

```bash
npm test
npm run lint
npm run build
```

Run these commands from `Week 4/04 - Project Blog UI/blog-ui`. Other lesson
projects provide `npm run lint` and `npm run build`.

## Suggested practice

1. Add a new Custom Hook for one repeated piece of UI behavior.
2. Add a small shared setting to the existing theme Context and consume it in
   two separate components.
3. In the blog UI, trace a saved post from the bookmark button through state
   updates and browser persistence.
4. Use the React DevTools Profiler to inspect a component before deciding
   whether `memo`, `useMemo`, or `useCallback` is useful.
5. Explain which blog values are local to the home page and which need to be
   shared with other routes.
6. Sketch a Redux Toolkit slice for the blog's saved posts, including state,
   actions, selectors, and a loading/error state for fetching posts.
7. In the advanced Redux project, load posts before users and observe how the
   author lookup updates when normalized user entities arrive.
8. Use React DevTools to compare renders while searching posts, then explain
   which values are selected, memoized, or derived rather than stored.
