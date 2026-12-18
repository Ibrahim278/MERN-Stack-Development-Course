# Handling UI States in React

A user interface changes in response to user actions and asynchronous work. A menu can be open or closed, a form can be submitting, and a data panel can be loading or showing results. These conditions are **UI states**.

In React, store changing values in state. When state changes, React renders the UI again to reflect the latest values. Describe the UI from the current state instead of changing DOM elements manually.

## A simple interaction state

Use `useState` when a component needs to remember something between renders. This example tracks whether a help panel is visible:

```jsx
import { useState } from 'react'

function HelpPanel() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? 'Hide help' : 'Show help'}
      </button>

      {isOpen && <p>Choose a topic to learn more.</p>}
    </section>
  )
}
```

Clicking the button updates `isOpen`; React then updates both the button label and whether the help text appears. The functional state update (`open => !open`) uses the latest value.

## Handling data states

When loading data, plan for more than just the successful response. A useful set of states is:

| State | What the user sees |
|---|---|
| `idle` | Instructions or a button to begin |
| `loading` | Progress feedback while waiting |
| `error` | A helpful message and a way to retry |
| `empty` | A clear message when there are no results |
| `success` | The loaded data |

This component loads a few example posts and renders each state:

```jsx
import { useState } from 'react'

function Posts() {
  const [status, setStatus] = useState('idle')
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')

  async function loadPosts() {
    setStatus('loading')
    setError('')

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
      )

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`)
      }

      const data = await response.json()
      setPosts(data)
      setStatus(data.length === 0 ? 'empty' : 'success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  return (
    <section>
      <h2>Posts</h2>
      <button type="button" onClick={loadPosts} disabled={status === 'loading'}>
        {status === 'loading' ? 'Loading…' : 'Load posts'}
      </button>

      {status === 'idle' && <p>Select “Load posts” to get started.</p>}
      {status === 'loading' && <p role="status">Loading posts…</p>}
      {status === 'error' && (
        <div role="alert">
          <p>Could not load posts: {error}</p>
          <button type="button" onClick={loadPosts}>Try again</button>
        </div>
      )}
      {status === 'empty' && <p>No posts were found.</p>}
      {status === 'success' && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </section>
  )
}
```

The status determines which feedback is visible, while `posts` and `error` hold the data needed by the success and error views. Disabling the button during loading prevents duplicate requests. Showing loading, empty, and error feedback makes the interface useful even when there is no data to display.

## Empty states

An **empty state** is what the interface shows when there is no content to display. It is different from a loading state (the app is still waiting) and an error state (the request failed). Show an empty state only after confirming that the data loaded successfully and there are no results.

Empty states should explain why nothing is shown and, when possible, offer a useful next step. For example, a new task list can invite someone to create their first task, while a search with no matches can offer a way to clear the search. These are different situations and should not be presented as if the app has failed.

```jsx
function TaskResults({ tasks, query, onCreateTask, onClearSearch }) {
  const normalizedQuery = query.trim().toLowerCase()
  const visibleTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(normalizedQuery),
  )

  if (tasks.length === 0) {
    return (
      <section>
        <h2>No tasks yet</h2>
        <p>Create a task to get started.</p>
        <button type="button" onClick={onCreateTask}>Create a task</button>
      </section>
    )
  }

  if (visibleTasks.length === 0) {
    return (
      <section>
        <h2>No matching tasks</h2>
        <p>Try a different search, or clear it to see all tasks.</p>
        <button type="button" onClick={onClearSearch}>Clear search</button>
      </section>
    )
  }

  return (
    <ul>
      {visibleTasks.map((task) => (
        <li key={task.id}>{task.title}</li>
      ))}
    </ul>
  )
}
```

In the data-loading example above, the `empty` status represents a successful response with no posts. The example here adds another distinction: the list may contain tasks while the current search has no matches.

## Good practices

- Keep state as small as possible; derive values from existing state when you can.
- Keep each state update tied to the event or result that caused it.
- Render every meaningful outcome, including loading, empty, and error cases; make empty messages relevant to the situation.
- Provide clear feedback and an action to recover from errors when possible.
- Use stable keys when rendering lists, as with `post.id` above.

## Run the project

From this directory, install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```
