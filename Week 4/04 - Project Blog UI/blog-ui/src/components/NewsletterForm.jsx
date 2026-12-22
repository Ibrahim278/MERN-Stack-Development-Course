import { useState } from 'react'

export default function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitted(true)
    setEmail('')
  }

  return (
    <section className="newsletter-card" id="newsletter" aria-labelledby="newsletter-heading">
      <p className="eyebrow">The Neural Brief</p>
      <h2 id="newsletter-heading">Make sense of what&apos;s next.</h2>
      <p>A concise weekly briefing on AI and emerging technology.</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <label className="visually-hidden" htmlFor="newsletter-email">Your email address</label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setIsSubmitted(false)
          }}
          required
        />
        <button type="submit" aria-label="Subscribe to the newsletter">↗</button>
      </form>
      {isSubmitted && <p className="form-feedback" role="status">Thanks for your interest. This demo doesn&apos;t send emails yet.</p>}
      {!isSubmitted && <p className="privacy-note">One useful briefing. No hype, no noise.</p>}
    </section>
  )
}
