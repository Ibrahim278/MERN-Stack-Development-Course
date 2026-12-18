import { Link, useParams, useSearchParams } from 'react-router-dom'

const users = [
  { id: 1, name: 'Ayesha Khan', email: 'ayesha@example.com', role: 'Python Developer' },
  { id: 2, name: 'Ali Raza', email: 'ali@example.com', role: 'UI/UX Designer' },
  { id: 3, name: 'Sara Ahmed', email: 'sara@example.com', role: 'Intern' },
  { id: 4, name: 'Hamza Noor', email: 'hamza@example.com', role: 'Front-End Developer' },
  { id: 5, name: 'Fatima Zahra', email: 'fatima@example.com', role: 'Full Stack Developer' },
  { id: 6, name: 'Usman Tariq', email: 'usman@example.com', role: 'AI Developer' },
  { id: 7, name: 'Maham Ali', email: 'maham@example.com', role: 'Data Scientist' },
  { id: 8, name: 'Ahmed Hassan', email: 'ahmed@example.com', role: 'Python Developer' },
  { id: 9, name: 'Zainab Malik', email: 'zainab@example.com', role: 'Front-End Developer' },
  { id: 10, name: 'Bilal Sheikh', email: 'bilal@example.com', role: 'Full Stack Developer' },
]

function UserDetails() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const roleFilter = searchParams.get('role') || 'All'
  const selectedUser = users.find((user) => user.id === Number(id))
  const filteredUsers =
    roleFilter === 'All'
      ? users
      : users.filter((user) => user.role === roleFilter)
  const visibleSelectedUser = filteredUsers.find(
    (user) => user.id === selectedUser?.id,
  )

  function handleRoleFilter(event) {
    const role = event.target.value

    if (role === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ role })
    }
  }

  return (
    <section>
      <p className="eyebrow">Dynamic Route</p>
      <h1>Users</h1>

      <label className="role-filter" htmlFor="role-filter">
        Filter by role
        <select
          id="role-filter"
          value={roleFilter}
          onChange={handleRoleFilter}
        >
          <option>All</option>
          <option>Python Developer</option>
          <option>UI/UX Designer</option>
          <option>Intern</option>
          <option>Front-End Developer</option>
          <option>Full Stack Developer</option>
          <option>AI Developer</option>
          <option>Data Scientist</option>
        </select>
      </label>

      <div className="user-list" aria-label="Users">
        {filteredUsers.map((user) => (
          <Link
            key={user.id}
            className={`user-link ${selectedUser?.id === user.id ? 'selected' : ''}`}
            to={`/users/${user.id}?role=${encodeURIComponent(roleFilter)}`}
          >
            {user.name}
          </Link>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="status-message">No users found for this role.</p>
      )}

      {visibleSelectedUser ? (
        <article className="user-details-card">
          <h2>{visibleSelectedUser.name}</h2>
          <p><strong>User ID:</strong> {visibleSelectedUser.id}</p>
          <p><strong>Email:</strong> {visibleSelectedUser.email}</p>
          <p><strong>Role:</strong> {visibleSelectedUser.role}</p>
        </article>
      ) : (
        <p className="status-message">No user found with ID {id}.</p>
      )}
    </section>
  )
}

export default UserDetails
