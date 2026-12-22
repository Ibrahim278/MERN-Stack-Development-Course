import BlogCard from './BlogCard.jsx'

export default function BlogList({
  posts,
  totalPosts,
  page,
  pageCount,
  startIndex,
  endIndex,
  onPageChange,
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
  sortBy,
  onSortChange,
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

      <label className="category-filter">
        <span>Filter by category</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </label>

      <div className="feed-controls">
        {requestState === 'success' && totalPosts > 0 && (
          <p className="results-summary" role="status">
            Showing {startIndex}–{endIndex} of {totalPosts} {totalPosts === 1 ? 'story' : 'stories'}
          </p>
        )}
        <label className="sort-field">
          <span>Sort by</span>
          <select
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title-asc">Title: A to Z</option>
            <option value="title-desc">Title: Z to A</option>
          </select>
        </label>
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
        <>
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
          {pageCount > 1 && (
            <nav className="pagination" aria-label="Story pages">
              <button
                className="page-button"
                type="button"
                disabled={page === 1}
                onClick={() => onPageChange(page - 1)}
              >
                ← Previous
              </button>
              <div className="page-numbers">
                {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                  (pageNumber) => (
                    <button
                      className={pageNumber === page ? 'page-number active' : 'page-number'}
                      key={pageNumber}
                      type="button"
                      aria-label={`Go to page ${pageNumber}`}
                      aria-current={pageNumber === page ? 'page' : undefined}
                      onClick={() => onPageChange(pageNumber)}
                    >
                      {pageNumber}
                    </button>
                  ),
                )}
              </div>
              <button
                className="page-button"
                type="button"
                disabled={page === pageCount}
                onClick={() => onPageChange(page + 1)}
              >
                Next →
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  )
}
