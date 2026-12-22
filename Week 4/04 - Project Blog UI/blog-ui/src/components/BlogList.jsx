import BlogCard from './BlogCard.jsx'

export default function BlogList({
  posts,
  categories,
  requestState,
  requestError,
  onRetry,
  savedIds,
  onToggleSaved,
  query,
  onQueryChange,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className="feed-column">
      <div className="feed-heading">
        <div>
          <p className="eyebrow">The latest in AI</p>
          <h2 id="stories-heading">
            {query || selectedCategory !== 'All' ? 'Stories for you' : 'Fresh perspectives'}
          </h2>
        </div>
        <label className="search-field">
          <span className="visually-hidden">Search AI and technology stories</span>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search AI stories"
          />
        </label>
      </div>

      <div className="category-list" aria-label="Filter by topic">
        {['All', ...categories].map((category) => (
          <button
            className={selectedCategory === category ? 'category-chip active' : 'category-chip'}
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => onCategoryChange(category)}
          >
            {category === 'All' ? 'Everything' : category}
          </button>
        ))}
      </div>

      {requestState === 'loading' && (
        <p className="state-message" role="status">Scanning the latest signals…</p>
      )}
      {requestState === 'error' && (
        <div className="state-message error-message" role="alert">
          <p>We couldn&apos;t load the stories. {requestError}</p>
          <button className="text-button" type="button" onClick={onRetry}>Try again ↗</button>
        </div>
      )}
      {requestState === 'empty' && (
        <p className="state-message" role="status">No stories have been published yet.</p>
      )}
      {requestState === 'success' && posts.length === 0 && (
        <p className="state-message" role="status">No stories match those filters. Try another search.</p>
      )}
      {requestState === 'success' && posts.length > 0 && (
        <div className="post-grid">
          {posts.map((post) => (
            <BlogCard
              key={post.id}
              post={post}
              isSaved={savedIds.includes(post.id)}
              onToggleSaved={onToggleSaved}
            />
          ))}
        </div>
      )}
    </div>
  )
}
