import assert from 'node:assert/strict'
import test from 'node:test'
import { filterPosts } from './filterPosts.js'

const posts = [
  { title: 'Designing for people', body: 'Make useful things.', category: 'design' },
  { title: 'A quiet morning', body: 'A story about a slow day.', category: 'life' },
  { title: 'Tools for thoughtful work', body: 'Design and technology meet.', category: 'design' },
]

test('filters article titles and body text without case sensitivity', () => {
  assert.deepEqual(filterPosts(posts, 'THOUGHTFUL', 'All'), [posts[2]])
})

test('combines a category filter with a search query', () => {
  assert.deepEqual(filterPosts(posts, 'design', 'design'), [posts[0], posts[2]])
})

test('returns no results when nothing matches', () => {
  assert.deepEqual(filterPosts(posts, 'missing', 'All'), [])
})
