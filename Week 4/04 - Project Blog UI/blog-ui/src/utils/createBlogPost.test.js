import assert from 'node:assert/strict'
import test from 'node:test'
import { createBlogPost } from './createBlogPost.js'

test('creates a trimmed AI blog with the configured author and reading time', () => {
  const post = createBlogPost({
    title: '  Building with AI  ',
    category: '  Generative AI ',
    body: '  A short introduction. ',
    detail: 'A practical article about building thoughtful AI tools.',
  }, 42)

  assert.equal(post.id, 42)
  assert.equal(post.title, 'Building with AI')
  assert.equal(post.category, 'Generative AI')
  assert.equal(post.body, 'A short introduction.')
  assert.equal(post.author, 'Ibrahim Irfan')
  assert.equal(post.readTime, '1 min read')
  assert.equal(post.image, 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85')
})

test('uses a trimmed custom image URL and a generic cover description', () => {
  const post = createBlogPost({
    title: 'Image URL example',
    category: 'Generative AI',
    body: 'A short introduction.',
    detail: 'A full article.',
    imageUrl: '  https://example.com/cover.jpg  ',
  }, 43)

  assert.equal(post.image, 'https://example.com/cover.jpg')
  assert.equal(post.imageAlt, 'Blog post cover image')
})
