# `useEffect` Basics and Side Effects

React components should render the same UI for the same props and state. A **side effect** is work that interacts with something outside that render, such as updating the browser tab title, starting a timer, subscribing to an event, or requesting data.

Use React's `useEffect` Hook to synchronize a component with an external system after React has rendered it. It takes an effect function and an optional dependency array:

```jsx
useEffect(() => {
  // Synchronize with an external system.

  return () => {
    // Undo the synchronization when needed.
  }
}, [dependencies])
```

## Dependencies control when an effect runs

- **No dependency array:** the effect runs after every render.
- **Empty array (`[]`):** the effect runs after the component is added to the page.
- **Dependencies (`[value]`):** the effect runs after the first render and again when a dependency changes.

Include every reactive value (props, state, or variables declared in the component) that the effect reads. This keeps the effect synchronized with the latest values.

## Common use cases

The examples in `src/App.jsx` demonstrate three common reasons to use an effect:

| Use case | Example | Dependency and cleanup |
|---|---|---|
| Synchronize with a browser API | Update `document.title` when the counter changes. | `[count]`; rerun when the count changes. |
| Subscribe to an external event | Listen for window resize events and display the current width. | `[]`; remove the event listener during cleanup. |
| Fetch external data | Load users from JSONPlaceholder and show request status. | `[]`; abort the request during cleanup. |

Use an effect when a component needs to stay synchronized with something outside React. For user actions or values that can be calculated during rendering, prefer an event handler or a direct calculation instead.

## Example: update the page title

The browser document title is external to React. This effect keeps it synchronized with the current click count:

```jsx
import { useEffect, useState } from 'react'

function ClickCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = `Clicked ${count} times`
  }, [count])

  return (
    <button type="button" onClick={() => setCount((current) => current + 1)}>
      Clicked {count} times
    </button>
  )
}
```

When `count` changes, React renders the updated button and then runs the effect to update the page title.

## Cleanup: remove subscriptions and listeners

Some effects start work that should stop when the component is removed or before the effect runs again. Return a cleanup function to undo that work. This example subscribes to the browser's resize event and removes the listener during cleanup:

```jsx
import { useEffect, useState } from 'react'

function WindowWidth() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    function updateWidth() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  return <p>Window width: {width}px</p>
}
```

The cleanup prevents the component from leaving an unused listener behind. In development, React Strict Mode may run an extra setup-and-cleanup cycle to help reveal effects that are not safely cleaned up.

## Example: fetch users

In `src/App.jsx`, an effect fetches users from `https://jsonplaceholder.typicode.com/users` when the component mounts. It passes an `AbortController` signal to `fetch` and aborts the request during cleanup. The component displays loading, error, empty, or success feedback based on the request result.

## When to use an effect

- Use effects to synchronize with external systems, such as browser APIs, timers, subscriptions, or network requests.
- Handle user actions in their event handlers. For example, submit a form from its `onSubmit` handler rather than watching state with an effect.
- Calculate values from props or state during rendering when possible; don't add an effect just to copy one state value into another.
- Include all dependencies the effect reads, and clean up subscriptions or other ongoing work.

## Run the project

From this directory, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
