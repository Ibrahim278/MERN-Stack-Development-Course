import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, Route, Routes, useParams } from 'react-router-dom'
import BlogCard from './components/BlogCard.jsx'
import BlogEditor from './components/BlogEditor.jsx'
import BlogList from './components/BlogList.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import NewsletterForm from './components/NewsletterForm.jsx'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { createBlogPost } from './utils/createBlogPost.js'
import { filterPosts, paginatePosts, sortPosts } from './utils/filterPosts.js'
import './App.css'

const POSTS_PER_PAGE = 4

function App() {
  const [remotePosts, setRemotePosts] = useState([])
  const [requestState, setRequestState] = useState('loading')
  const [requestError, setRequestError] = useState('')
  const [requestNumber, setRequestNumber] = useState(0)
  const [savedIds, setSavedIds] = useLocalStorage('neural-notes:saved-posts', [])
  const [publishedPosts, setPublishedPosts] = useLocalStorage(
    'neural-notes:published-posts',
    [],
  )

  const posts = useMemo(
    () => [...publishedPosts, ...remotePosts],
    [publishedPosts, remotePosts],
  )

  useEffect(() => {
    const controller = new AbortController()

    async function loadPosts() {
      setRequestState('loading')
      setRequestError('')

      try {
        const response = await fetch('/posts.json', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`The article service returned ${response.status}.`)
        }

        const data = await response.json()
        const articles = data.posts
        setRemotePosts(articles)
        setRequestState(articles.length === 0 ? 'empty' : 'success')
      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        setRequestError(
          error instanceof Error ? error.message : 'Unable to load articles.',
        )
        setRequestState('error')
      }
    }

    loadPosts()
    return () => controller.abort()
  }, [requestNumber])

  const categories = useMemo(
    () => [...new Set(posts.map((post) => post.category))].sort(),
    [posts],
  )

  const toggleSaved = useCallback((postId) => {
    setSavedIds((currentIds) =>
      currentIds.includes(postId)
        ? currentIds.filter((id) => id !== postId)
        : [...currentIds, postId],
    )
  }, [setSavedIds])

  const publishPost = useCallback((draft) => {
    const nextId = Math.max(Date.now(), ...posts.map((post) => post.id + 1))
    const post = createBlogPost(draft, nextId)
    setPublishedPosts((currentPosts) => [post, ...currentPosts])
    return post
  }, [posts, setPublishedPosts])

  function retryLoading() {
    setRequestNumber((currentNumber) => currentNumber + 1)
  }

  const sharedProps = {
    posts,
    categories,
    requestState,
    requestError,
    onRetry: retryLoading,
    savedIds,
    onToggleSaved: toggleSaved,
  }

  return (
    <div className="site">
      <Header savedCount={savedIds.length} />
      <Routes>
        <Route path="/" element={<HomePage {...sharedProps} />} />
        <Route path="/write" element={<BlogEditor onPublish={publishPost} />} />
        <Route path="/saved" element={<SavedPage {...sharedProps} />} />
        <Route path="/posts/:postId" element={<ArticlePage {...sharedProps} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
  )
}

function HomePage({
  posts,
  categories,
  requestState,
  requestError,
  onRetry,
  savedIds,
  onToggleSaved,
}) {
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('newest')
  const [currentPage, setCurrentPage] = useState(1)
  const filteredPosts = useMemo(
    () => filterPosts(posts, query, selectedCategory),
    [posts, query, selectedCategory],
  )
  const featuredPost =
    query.trim() === '' && selectedCategory === 'All' ? posts[0] : null
  const visiblePosts = featuredPost
    ? filteredPosts.filter((post) => post.id !== featuredPost.id)
    : filteredPosts
  const sortedPosts = useMemo(
    () => sortPosts(visiblePosts, sortBy),
    [visiblePosts, sortBy],
  )
  const pagination = useMemo(
    () => paginatePosts(sortedPosts, currentPage, POSTS_PER_PAGE),
    [sortedPosts, currentPage],
  )

  function changeQuery(nextQuery) {
    setQuery(nextQuery)
    setCurrentPage(1)
  }

  function changeCategory(nextCategory) {
    setSelectedCategory(nextCategory)
    setCurrentPage(1)
  }

  function changeSort(nextSort) {
    setSortBy(nextSort)
    setCurrentPage(1)
  }

  return (
    <main className="page-shell">
      <Hero
        featuredPost={featuredPost}
        isSaved={featuredPost ? savedIds.includes(featuredPost.id) : false}
        onToggleSaved={onToggleSaved}
      />
      <section className="content-grid" aria-label="AI and technology stories">
        <BlogList
          posts={pagination.posts}
          totalPosts={sortedPosts.length}
          page={pagination.page}
          pageCount={pagination.pageCount}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          onPageChange={setCurrentPage}
          categories={categories}
          requestState={requestState}
          requestError={requestError}
          onRetry={onRetry}
          savedIds={savedIds}
          onToggleSaved={onToggleSaved}
          query={query}
          onQueryChange={changeQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={changeCategory}
          sortBy={sortBy}
          onSortChange={changeSort}
        />
        <aside className="sidebar">
          <div className="sidebar-note">
            <p className="eyebrow">About Neural Notes</p>
            <h2>Human ideas. Machine intelligence.</h2>
            <p>
              Clear-eyed reporting and practical perspectives on the AI
              changing how we work, create, and live.
            </p>
            <span className="note-mark" aria-hidden="true">✳</span>
          </div>
          <NewsletterForm />
          {categories.length > 0 && (
            <div className="topic-box">
              <p className="eyebrow">Explore a topic</p>
              <div className="topic-list">
                {categories.slice(0, 6).map((category) => (
                  <button
                    className="topic-link"
                    key={category}
                    type="button"
                    onClick={() => {
                      changeCategory(category)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                  >
                    {category}<span aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </section>
    </main>
  )
}

function SavedPage({
  posts,
  savedIds,
  requestState,
  requestError,
  onRetry,
  onToggleSaved,
}) {
  const savedPosts = posts.filter((post) => savedIds.includes(post.id))

  return (
    <main className="page-shell inner-page">
      <p className="eyebrow"><span className="eyebrow-line" /> Your AI reading list</p>
      <h1>Saved <em>signals.</em></h1>
      <p className="page-intro">The ideas on AI and technology you want to revisit.</p>
      {requestState === 'loading' && <p className="state-message" role="status">Loading your saved stories…</p>}
      {requestState === 'error' && (
        <div className="state-message error-message" role="alert">
          <p>We couldn&apos;t load your saved stories. {requestError}</p>
          <button className="text-button" type="button" onClick={onRetry}>Try again ↗</button>
        </div>
      )}
      {requestState === 'success' && savedPosts.length === 0 && (
        <div className="empty-list">
          <p className="empty-mark" aria-hidden="true">↗</p>
          <h2>Your reading list is waiting.</h2>
          <p>Save an AI story with the bookmark button to find it here.</p>
          <Link className="button-link" to="/">Explore stories</Link>
        </div>
      )}
      {requestState === 'success' && savedPosts.length > 0 && (
        <div className="post-grid saved-grid">
          {savedPosts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              isSaved
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      )}
    </main>
  )
}

function ArticlePage({
  posts,
  requestState,
  requestError,
  onRetry,
  savedIds,
  onToggleSaved,
}) {
  const { postId } = useParams()
  const post = posts.find((article) => article.id === Number(postId))

  if (requestState === 'loading') {
    return <main className="page-shell inner-page"><p className="state-message" role="status">Loading story…</p></main>
  }

  if (requestState === 'error') {
    return (
      <main className="page-shell inner-page">
        <div className="state-message error-message" role="alert">
          <p>We couldn&apos;t load this story. {requestError}</p>
          <button className="text-button" type="button" onClick={onRetry}>Try again ↗</button>
        </div>
      </main>
    )
  }

  if (!post) {
    return <NotFoundPage />
  }

  return (
    <main className="page-shell article-page">
      <Link className="back-link" to="/">← Back to AI stories</Link>
      <article>
        <header className="article-heading">
          <span className="article-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="article-deck">{post.body}</p>
          <div className="article-byline">
            <span>By {post.author}</span>
            <span>{post.readTime}</span>
            <button
              className="text-button"
              type="button"
              aria-pressed={savedIds.includes(post.id)}
              onClick={() => onToggleSaved(post.id)}
            >
              {savedIds.includes(post.id) ? 'Saved ✓' : 'Save story +'}
            </button>
          </div>
        </header>
        <img className="article-cover" src={post.image} alt={post.imageAlt} />
        <div className="article-body">
          <p className="article-dropcap">{post.body}</p>
          <p>{post.detail}</p>
          <p>
            Neural Notes explores the people and ideas shaping this technology.
            The goal is not to predict every breakthrough, but to understand
            what changes, who it affects, and which questions we should ask next.
          </p>
        </div>
      </article>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="page-shell inner-page not-found">
      <p className="eyebrow">404 / Signal not found</p>
      <h1>This story <em>is offline.</em></h1>
      <p className="page-intro">The page may have moved or the link may be out of date.</p>
      <Link className="button-link" to="/">Back to Neural Notes</Link>
    </main>
  )
}

export default App
