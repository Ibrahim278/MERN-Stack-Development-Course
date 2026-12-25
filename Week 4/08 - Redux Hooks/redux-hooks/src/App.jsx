import { useState } from 'react'
import { useDispatch, useSelector, useStore } from 'react-redux'
import {
  addBlog,
  deleteBlog,
  likeBlog,
  selectBlogCount,
  selectBlogs,
  updateBlog,
} from './features/blogs/blogSlice'
import './App.css'

const emptyForm = {
  title: '',
  author: '',
  content: '',
}

function StoreInspector() {
  const store = useStore()
  const [snapshot, setSnapshot] = useState(null)

  return (
    <details className="store-inspector">
      <summary>Inspect the Redux store (advanced)</summary>
      <p>
        <code>useStore</code> exposes the store directly. This snapshot changes
        only when you capture it again; use <code>useSelector</code> for
        reactive UI.
      </p>
      <button
        className="secondary-button"
        type="button"
        onClick={() => setSnapshot(store.getState())}
      >
        Capture current state
      </button>
      {snapshot && <pre>{JSON.stringify(snapshot, null, 2)}</pre>}
    </details>
  )
}

function App() {
  const blogs = useSelector(selectBlogs)
  const blogCount = useSelector(selectBlogCount)
  const dispatch = useDispatch()
  const [form, setForm] = useState(emptyForm)
  const [editingBlogId, setEditingBlogId] = useState(null)
  const [formError, setFormError] = useState('')

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
    setFormError('')
  }

  const clearForm = () => {
    setForm(emptyForm)
    setEditingBlogId(null)
    setFormError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const title = form.title.trim()
    const content = form.content.trim()
    const author = form.author.trim() || 'Anonymous'

    if (!title || !content) {
      setFormError('Please enter a title and blog content.')
      return
    }

    if (editingBlogId) {
      dispatch(
        updateBlog({
          id: editingBlogId,
          changes: { title, author, content },
        }),
      )
    } else {
      dispatch(
        addBlog({
          id: crypto.randomUUID(),
          title,
          author,
          content,
        }),
      )
    }

    clearForm()
  }

  const startEditing = (blog) => {
    setForm({
      title: blog.title,
      author: blog.author,
      content: blog.content,
    })
    setEditingBlogId(blog.id)
    setFormError('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (blogId) => {
    dispatch(deleteBlog(blogId))
    if (editingBlogId === blogId) {
      clearForm()
    }
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Redux Toolkit practice</p>
        <h1>My Blog</h1>
        <p className="intro">
          Write a post and see Redux reducers manage the blog collection.
        </p>
      </header>

      <section className="form-panel" aria-labelledby="form-heading">
        <h2 id="form-heading">{editingBlogId ? 'Edit post' : 'Write a post'}</h2>
        <form className="blog-form" onSubmit={handleSubmit}>
          <label>
            Title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="A clear, engaging title"
              required
            />
          </label>
          <label>
            Author
            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Your name (optional)"
            />
          </label>
          <label>
            Blog content
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="What would you like to share?"
              rows="5"
              required
            />
          </label>
          {formError && (
            <p className="form-error" role="alert">
              {formError}
            </p>
          )}
          <div className="form-actions">
            <button className="primary-button" type="submit">
              {editingBlogId ? 'Save changes' : 'Publish post'}
            </button>
            {editingBlogId && (
              <button
                className="secondary-button"
                type="button"
                onClick={clearForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="posts-section" aria-labelledby="posts-heading">
        <div className="posts-heading">
          <h2 id="posts-heading">Published posts</h2>
          <span>{blogCount}</span>
        </div>
        {blogs.length === 0 ? (
          <p className="empty-state">
            No posts yet. Publish one above to get started.
          </p>
        ) : (
          <div className="blog-list">
            {blogs.map((blog) => (
              <article className="blog-card" key={blog.id}>
                <div className="blog-card-heading">
                  <div>
                    <h3>{blog.title}</h3>
                    <p className="byline">By {blog.author}</p>
                  </div>
                </div>
                <p className="blog-content">{blog.content}</p>
                <div className="blog-actions">
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => dispatch(likeBlog(blog.id))}
                    aria-label={`Like ${blog.title}; ${blog.likes} likes`}
                  >
                    Like · {blog.likes}
                  </button>
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => startEditing(blog)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-button"
                    type="button"
                    onClick={() => handleDelete(blog.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <StoreInspector />
    </main>
  )
}

export default App
