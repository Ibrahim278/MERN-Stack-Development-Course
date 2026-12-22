import BlogCard from './BlogCard.jsx'

export default function Hero({ featuredPost, isSaved, onToggleSaved }) {
  return (
    <section className="intro" aria-labelledby="hero-heading">
      <div className="hero-intro">
        <p className="eyebrow">
          <span className="eyebrow-line" /> AI, technology &amp; what comes next
        </p>
        <h1 id="hero-heading">Intelligence is <em>changing.</em></h1>
        <p className="intro-copy">
          A human perspective on artificial intelligence: the breakthroughs,
          the people behind them, and the ideas shaping tomorrow.
        </p>
        <div className="hero-topics" aria-label="Topics covered">
          <span>Machine learning</span>
          <span>Responsible AI</span>
          <span>Future of work</span>
        </div>
      </div>

      {featuredPost && (
        <section className="featured-section" aria-labelledby="featured-heading">
          <div className="section-kicker">
            <h2 id="featured-heading">The signal</h2>
            <span>EDITOR&apos;S PICK / 01</span>
          </div>
          <BlogCard
            post={featuredPost}
            variant="featured"
            isSaved={isSaved}
            onToggleSaved={onToggleSaved}
          />
        </section>
      )}
    </section>
  )
}
