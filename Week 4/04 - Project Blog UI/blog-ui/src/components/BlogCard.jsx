import { memo } from 'react'
import { Link } from 'react-router-dom'

function BlogCard({ post, variant = 'standard', isSaved, onToggleSaved }) {
  return (
    <article className={`post-card ${variant}`}>
      <div className="post-image-wrap">
        <Link to={`/posts/${post.id}`} aria-label={`Read ${post.title}`}>
          <img className="post-image" src={post.image} alt={post.imageAlt} loading="lazy" />
        </Link>
        <span className="image-category">{post.category}</span>
        <button
          className={isSaved ? 'bookmark-button saved' : 'bookmark-button'}
          type="button"
          aria-label={isSaved ? `Remove ${post.title} from saved stories` : `Save ${post.title}`}
          aria-pressed={isSaved}
          onClick={() => onToggleSaved(post.id)}
        >
          <span aria-hidden="true">{isSaved ? '✓' : '+'}</span>
        </button>
      </div>
      <div className="post-copy">
        <div className="post-meta">
          <span>By {post.author}</span>
          <span className="meta-dot" aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <h3><Link to={`/posts/${post.id}`}>{post.title}</Link></h3>
        <p className="post-excerpt">{post.body}</p>
        <Link className="read-link" to={`/posts/${post.id}`}>
          Explore story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

export default memo(BlogCard)
