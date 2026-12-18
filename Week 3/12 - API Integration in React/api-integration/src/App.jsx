import { useEffect, useState } from 'react'
import './App.css'

const USERS_API = 'https://jsonplaceholder.typicode.com/users'

// Components receive data from their parent through props.
function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="user-avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </div>
      <div>
        <h3>{user.name}</h3>
        <p>{user.email}</p>
        <p>@{user.username}</p>
      </div>
    </article>
  )
}

function App() {
  // State stores values that can change and cause the UI to re-render.
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refreshCount, setRefreshCount] = useState(0)

  // useEffect performs a side effect after React renders the component.
  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(USERS_API, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchUsers()

    // Cleanup prevents an API request update after the component unmounts.
    return () => controller.abort()
  }, [refreshCount])

  // The form input is controlled by React state.
  function handleSearchChange(event) {
    setSearchTerm(event.target.value)
  }

  function handleRefresh() {
    setRefreshCount((currentCount) => currentCount + 1)
  }

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email} ${user.username}`
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase()),
  )

  return (
    <main className="api-page">
      <header className="page-header">
        <div>
          <p className="eyebrow">Week 3 - React</p>
          <h1>API Integration</h1>
          <p>Fetch, search, and display users from a public REST API.</p>
        </div>

        {/* An event handler responds to a button click. */}
        <button type="button" className="refresh-button" onClick={handleRefresh}>
          Refresh users
        </button>
      </header>

      {/* A controlled form search updates state on every keystroke. */}
      <form className="search-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="user-search">Search users</label>
        <input
          id="user-search"
          type="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Name, username, or email"
        />
      </form>

      {/* Conditional rendering handles loading, error, empty, and success UI states. */}
      {loading && (
        <div className="status-message" role="status">
          Loading users...
        </div>
      )}

      {!loading && error && (
        <div className="status-message error-message" role="alert">
          <p>Unable to load users: {error}</p>
          <button type="button" onClick={handleRefresh}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && filteredUsers.length === 0 && (
        <div className="status-message">
          No users match "{searchTerm}".
        </div>
      )}

      {!loading && !error && filteredUsers.length > 0 && (
        <>
          <p className="results-count">
            Showing {filteredUsers.length} of {users.length} users
          </p>
          <section className="user-grid" aria-label="User results">
            {/* Array.map renders a reusable component for every API item. */}
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </section>
        </>
      )}
    </main>
  )
}

export default App
