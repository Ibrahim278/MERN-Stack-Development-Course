import { memo, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchBlogs,
  selectBlogById,
  selectBlogEntities,
  selectBlogIds,
} from './features/blogs/blogsSlice'
import { fetchUsers, selectAllUsers, selectUserById } from './features/users/usersSlice'
import './App.css'

function UserSection() {
  const dispatch = useDispatch()
  const users = useSelector(selectAllUsers)
  const status = useSelector((state) => state.users.status)
  const error = useSelector((state) => state.users.error)

  return (
    <section className="data-section" aria-labelledby="users-heading">
      <div className="section-heading">
        <div>
          <h2 id="users-heading">Users</h2>
          <p>
            {users.length
              ? `${users.length} user entities stored by ID.`
              : 'Load users to populate the normalized users table.'}
          </p>
        </div>
        <button
          type="button"
          className="load-button"
          onClick={() => dispatch(fetchUsers())}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Loading users…' : 'Load users'}
        </button>
      </div>
      {status === 'failed' && (
        <p className="error-message" role="alert">
          {error || 'Could not load users.'}
        </p>
      )}
      {status === 'succeeded' && users.length > 0 && (
        <ul className="entity-list user-list">
          {users.map((user) => (
            <li className="entity-card" key={user.id}>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

const BlogCard = memo(function BlogCard({ blogId }) {
  const blog = useSelector((state) => selectBlogById(state, blogId))
  const author = useSelector((state) =>
    blog ? selectUserById(state, blog.userId) : undefined,
  )

  if (!blog) {
    return null
  }

  return (
    <li className="entity-card">
      <h3>{blog.title}</h3>
      <p className="byline">
        Author:{' '}
        {author ? `${author.name} (user #${blog.userId})` : `Unknown user #${blog.userId}`}
      </p>
      <p>{blog.body}</p>
    </li>
  )
})

function BlogSection() {
  const dispatch = useDispatch()
  const blogIds = useSelector(selectBlogIds)
  const blogEntities = useSelector(selectBlogEntities)
  const status = useSelector((state) => state.blogs.status)
  const error = useSelector((state) => state.blogs.error)
  const [query, setQuery] = useState('')

  const visibleBlogIds = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return blogIds.filter((blogId) => {
      const blog = blogEntities[blogId]
      return (
        blog &&
        `${blog.title} ${blog.body}`.toLowerCase().includes(normalizedQuery)
      )
    })
  }, [blogEntities, blogIds, query])

  return (
    <section className="data-section" aria-labelledby="blogs-heading">
      <div className="section-heading">
        <div>
          <h2 id="blogs-heading">Blog posts</h2>
          <p>
            {blogIds.length
              ? `${blogIds.length} posts reference authors using userId.`
              : 'Load posts to see normalized user-post relationships.'}
          </p>
        </div>
        <button
          type="button"
          className="load-button"
          onClick={() => dispatch(fetchBlogs())}
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Loading posts…' : 'Load posts'}
        </button>
      </div>
      <label className="search-field">
        Search posts
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter by title or content"
          disabled={blogIds.length === 0}
        />
      </label>
      {status === 'failed' && (
        <p className="error-message" role="alert">
          {error || 'Could not load posts.'}
        </p>
      )}
      {status === 'succeeded' && blogIds.length > 0 && (
        <>
          <p className="result-count">
            Showing {visibleBlogIds.length} of {blogIds.length} posts
          </p>
          {visibleBlogIds.length > 0 ? (
            <ul className="entity-list blog-list">
              {visibleBlogIds.map((blogId) => (
                <BlogCard blogId={blogId} key={blogId} />
              ))}
            </ul>
          ) : (
            <p className="empty-state">No posts match that search.</p>
          )}
        </>
      )}
    </section>
  )
}

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Redux Toolkit patterns</p>
        <h1>Normalized Users &amp; Blogs</h1>
        <p>
          Load related data stored by ID, then search posts and see only
          affected views update.
        </p>
      </header>

      <UserSection />
      <BlogSection />

      <aside className="pattern-note">
        <h2>Normalized, derived, and selected</h2>
        <p>
          Users and posts live once in separate ID-keyed tables. Posts keep a
          <code> userId </code>
          reference; each memoized post card selects its post and author by ID.
          Search results are derived from Redux data rather than stored as
          duplicate state.
        </p>
      </aside>
    </main>
  )
}

export default App
