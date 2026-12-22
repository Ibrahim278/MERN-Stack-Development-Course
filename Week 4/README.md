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
- Trace how state, routing, forms, persistence, and API data work in the blog UI.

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
