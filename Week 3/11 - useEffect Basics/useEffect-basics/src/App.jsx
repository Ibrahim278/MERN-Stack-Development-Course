import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [width, setWidth] = useState(window.innerWidth)
  const [users, setUsers] = useState([])
  const [usersStatus, setUsersStatus] = useState('loading')
  const [usersError, setUsersError] = useState('')

  // Keep the browser tab title synchronized with the current count.
  useEffect(() => {
    document.title = `Clicked ${count} times`
  }, [count])

  // Subscribe to window resize events and remove the listener on cleanup.
  useEffect(() => {
    function updateWidth() {
      setWidth(window.innerWidth)
    }

    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  // Fetch external data on mount and abort the request when this effect is cleaned up.
  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`)
        }

        const data = await response.json()
        setUsers(data)
        setUsersStatus(data.length === 0 ? 'empty' : 'success')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setUsersError(
          error instanceof Error ? error.message : 'Unable to load users.',
        )
        setUsersStatus('error')
      }
    }

    fetchUsers()
    return () => controller.abort()
  }, [])

  return (
    <main id="center">
      <h1>useEffect Basics</h1>
      <p>
        Effects synchronize a component with things outside React, such as the
        browser document and window.
      </p>

      <section>
        <h2>Synchronize the page title</h2>
        <p>Click the button to update this counter and the browser tab title.</p>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((current) => current + 1)}
        >
          Clicked {count} times
        </button>
      </section>

      <section>
        <h2>Clean up an event listener</h2>
        <p>Current window width: {width}px</p>
        <p>Resize the browser to see the value update.</p>
      </section>

      <section>
        <h2>Fetch users with an effect</h2>
        {usersStatus === 'loading' && <p role="status">Loading users…</p>}
        {usersStatus === 'error' && (
          <p role="alert">Could not load users: {usersError}</p>
        )}
        {usersStatus === 'empty' && <p>No users were found.</p>}
        {usersStatus === 'success' && (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                {user.name} — {user.email}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
