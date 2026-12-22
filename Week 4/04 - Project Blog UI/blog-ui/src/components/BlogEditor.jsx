import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const initialDraft = {
  title: '',
  category: 'Generative AI',
  imageUrl: '',
  body: '',
  detail: '',
}

export default function BlogEditor({ onPublish }) {
  const [draft, setDraft] = useState(initialDraft)
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setDraft((currentDraft) => ({ ...currentDraft, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const post = onPublish(draft)
    setDraft(initialDraft)
    navigate(`/posts/${post.id}`)
  }

  return (
    <main className="page-shell editor-page">
      <Link className="back-link" to="/">← Back to stories</Link>
      <p className="eyebrow"><span className="eyebrow-line" /> Share your perspective</p>
      <h1>Add a new <em>story.</em></h1>
      <p className="page-intro">
        Publish an AI or technology article to your local reading experience.
      </p>

      <form className="blog-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="blog-title">Title</label>
          <input
            id="blog-title"
            name="title"
            value={draft.title}
            onChange={handleChange}
            maxLength={120}
            placeholder="What should readers know?"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="blog-category">Topic</label>
          <input
            id="blog-category"
            name="category"
            value={draft.category}
            onChange={handleChange}
            maxLength={40}
            placeholder="e.g. Responsible AI"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="blog-image-url">Image URL</label>
          <input
            id="blog-image-url"
            name="imageUrl"
            type="url"
            value={draft.imageUrl}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
          <span className="field-hint">Optional. Leave blank to use the default cover image.</span>
        </div>
        <div className="form-field">
          <label htmlFor="blog-body">Short introduction</label>
          <textarea
            id="blog-body"
            name="body"
            value={draft.body}
            onChange={handleChange}
            maxLength={280}
            rows={3}
            placeholder="Summarize your story in a few sentences."
            required
          />
          <span className="field-hint">{draft.body.length}/280 characters</span>
        </div>
        <div className="form-field">
          <label htmlFor="blog-detail">Article</label>
          <textarea
            id="blog-detail"
            name="detail"
            value={draft.detail}
            onChange={handleChange}
            rows={8}
            placeholder="Write your full AI or technology article here."
            required
          />
        </div>
        <p className="author-preview">Author: <strong>Ibrahim Irfan</strong></p>
        <div className="form-actions">
          <Link className="cancel-link" to="/">Cancel</Link>
          <button className="button-link publish-button" type="submit">Publish blog ↗</button>
        </div>
      </form>
    </main>
  )
}
