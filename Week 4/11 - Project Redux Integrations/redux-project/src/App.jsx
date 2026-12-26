import { useMemo, useState } from 'react'
import { nanoid } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import {
  postAdded,
  postDeleted,
  postLikeToggled,
  postUpdated,
} from './redux/blogsSlice.js'
import './App.css'

const emptyDraft = {
  title: '',
  author: 'Ibrahim Irfan',
  category: 'AI',
  content: '',
}

const categories = ['AI', 'Apple', 'Developer Tools', 'Emerging Tech']

function App() {
  const dispatch = useDispatch()
  const posts = useSelector((state) => state.blogs.items)
  const [search, setSearch] = useState('')
  const [draft, setDraft] = useState(emptyDraft)
  const [editingId, setEditingId] = useState(null)

  const visiblePosts = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return posts

    return posts.filter((post) =>
      [post.title, post.author, post.category, post.content].some((value) =>
        value.toLowerCase().includes(query),
      ),
    )
  }, [posts, search])

  function handleSubmit(event) {
    event.preventDefault()
    const changes = {
      title: draft.title.trim(),
      author: draft.author.trim(),
      category: draft.category,
      content: draft.content.trim(),
    }

    if (editingId) {
      dispatch(postUpdated({ id: editingId, changes }))
      setEditingId(null)
    } else {
      dispatch(
        postAdded({
          id: nanoid(),
          ...changes,
          createdAt: new Date().toISOString(),
          likes: 0,
          likedByMe: false,
        }),
      )
    }

    setDraft({ ...emptyDraft })
  }

  function startEditing(post) {
    setEditingId(post.id)
    setDraft({
      title: post.title,
      author: post.author,
      category: post.category,
      content: post.content,
    })
  }

  function cancelEditing() {
    setEditingId(null)
    setDraft({ ...emptyDraft })
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Ibrahim Irfan Tech Journal home">
          <span className="brand-mark" aria-hidden="true">
            II
          </span>
          <span>Ibrahim&apos;s Tech Journal</span>
        </a>
        <span className="header-note">AI · Apple · emerging technology</span>
      </header>

      <main>
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">Technology, without the noise</p>
          <h1 id="page-title">AI, Macs &amp; what&apos;s next</h1>
          <p className="intro-copy">
            I&apos;m Ibrahim Irfan. I write about practical AI, Macs and
            Apple&apos;s Pro Display XDR, developer tools, and the ideas shaping
            modern technology.
          </p>
          <div className="intro-meta">
            <span>{posts.length} stories</span>
            <span className="meta-divider" aria-hidden="true">
              /
            </span>
            <span>By Ibrahim Irfan</span>
          </div>
        </section>

        <div className="content-grid">
          <section className="editor-card" aria-labelledby="editor-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  {editingId ? 'Update a story' : 'From Ibrahim Irfan'}
                </p>
                <h2 id="editor-title">
                  {editingId ? 'Edit your post' : 'Write a post'}
                </h2>
              </div>
              <span className="editor-icon" aria-hidden="true">
                +
              </span>
            </div>

            <form className="post-form" onSubmit={handleSubmit}>
              <label>
                Post title
                <input
                  required
                  maxLength="90"
                  value={draft.title}
                  onChange={(event) =>
                    setDraft({ ...draft, title: event.target.value })
                  }
                  placeholder="Give your story a clear title"
                />
              </label>
              <div className="form-row">
                <label>
                  Author
                  <input
                    required
                    maxLength="40"
                    value={draft.author}
                    onChange={(event) =>
                      setDraft({ ...draft, author: event.target.value })
                    }
                    placeholder="Ibrahim Irfan"
                  />
                </label>
                <label>
                  Topic
                  <select
                    value={draft.category}
                    onChange={(event) =>
                      setDraft({ ...draft, category: event.target.value })
                    }
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Your story
                <textarea
                  required
                  rows="5"
                  maxLength="1200"
                  value={draft.content}
                  onChange={(event) =>
                    setDraft({ ...draft, content: event.target.value })
                  }
                  placeholder="What would you like to share?"
                />
              </label>
              <div className="form-actions">
                {editingId && (
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={cancelEditing}
                  >
                    Cancel
                  </button>
                )}
                <button className="button button-primary" type="submit">
                  {editingId ? 'Save changes' : 'Publish post'}
                </button>
              </div>
            </form>
          </section>

          <section className="feed" aria-labelledby="feed-title">
            <div className="feed-heading">
              <div>
                <p className="eyebrow">AI, Apple, and more</p>
                <h2 id="feed-title">Latest technology notes</h2>
              </div>
              <label className="search-box">
                <span className="visually-hidden">Search stories</span>
                <span className="search-icon" aria-hidden="true">
                  ⌕
                </span>
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search technology notes"
                />
              </label>
            </div>

            <div className="post-list" aria-live="polite">
              {visiblePosts.length > 0 ? (
                visiblePosts.map((post) => (
                  <article className="post-card" key={post.id}>
                    <div className="post-topline">
                      <span className="category-pill">{post.category}</span>
                      <time dateTime={post.createdAt}>
                        {new Date(post.createdAt).toLocaleDateString(
                          undefined,
                          {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          },
                        )}
                      </time>
                    </div>
                    <h3>{post.title}</h3>
                    <p className="post-content">{post.content}</p>
                    <div className="post-footer">
                      <span className="post-author">
                        <span className="author-avatar" aria-hidden="true">
                          {post.author.charAt(0).toUpperCase()}
                        </span>
                        {post.author}
                      </span>
                      <div className="post-actions">
                        <button
                          className={`text-button like-button${post.likedByMe ? ' is-liked' : ''}`}
                          type="button"
                          aria-pressed={post.likedByMe}
                          onClick={() => dispatch(postLikeToggled(post.id))}
                        >
                          {post.likedByMe ? 'Liked' : 'Like'} · {post.likes}
                        </button>
                        <button
                          className="text-button"
                          type="button"
                          onClick={() => startEditing(post)}
                        >
                          Edit
                        </button>
                        <button
                          className="text-button delete-button"
                          type="button"
                          aria-label={`Delete ${post.title}`}
                          onClick={() => dispatch(postDeleted(post.id))}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="empty-state">
                  <span className="empty-mark" aria-hidden="true">
                    ?
                  </span>
                  <h3>No stories found</h3>
                  <p>
                    {posts.length === 0
                      ? 'Write the first post to get the conversation started.'
                      : 'Try a different search or publish a new story.'}
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <span>Ibrahim Irfan · Tech Journal</span>
        <span>Posts are stored in Redux for this session only.</span>
      </footer>
    </div>
  )
}

export default App
