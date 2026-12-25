import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from './features/users/usersSlice'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const { items: users, status, error } = useSelector((state) => state.users)

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Redux Toolkit lesson</p>
        <h1>Async Thunks &amp; Middleware</h1>
        <p>
          Load a sample user list and follow each async request through Redux.
        </p>
      </header>

      <section className="users-panel" aria-labelledby="users-heading">
        <div className="panel-heading">
          <div>
            <h2 id="users-heading">Users</h2>
            <p>Data is requested from JSONPlaceholder when you load it.</p>
          </div>
          <button
            className="load-button"
            type="button"
            onClick={() => dispatch(fetchUsers())}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Loading…' : 'Load users'}
          </button>
        </div>

        {status === 'idle' && (
          <p className="status-message">Select “Load users” to start a request.</p>
        )}
        {status === 'loading' && (
          <p className="status-message" role="status">
            Request in progress…
          </p>
        )}
        {status === 'failed' && (
          <p className="error-message" role="alert">
            Could not load users: {error || 'Unknown error'}
          </p>
        )}
        {status === 'succeeded' && users.length === 0 && (
          <p className="status-message">The request succeeded but returned no users.</p>
        )}
        {status === 'succeeded' && users.length > 0 && (
          <>
            <p className="result-count">
              Loaded {users.length} {users.length === 1 ? 'user' : 'users'}.
            </p>
            <ul className="user-list">
              {users.map((user) => (
                <li className="user-card" key={user.id}>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                  <p>{user.company?.name}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <aside className="middleware-note">
        <h2>Middleware activity</h2>
        <p>
          Open the browser console to see the development-only action type
          logger. The thunk middleware also handles the async function returned
          by <code>fetchUsers()</code>.
        </p>
      </aside>
    </main>
  )
}

export default App
