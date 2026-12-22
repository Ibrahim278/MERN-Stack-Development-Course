import assert from 'node:assert/strict'
import test from 'node:test'
import { filterPosts, paginatePosts, sortPosts } from './filterPosts.js'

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

test('sorts without mutating the original posts', () => {
  const newestFirst = [...posts]

  assert.deepEqual(sortPosts(posts, 'oldest'), [...posts].reverse())
  assert.deepEqual(sortPosts(posts, 'title-asc').map((post) => post.title), [
    'A quiet morning',
    'Designing for people',
    'Tools for thoughtful work',
  ])
  assert.deepEqual(posts, newestFirst)
})

test('returns the requested page and clamps out-of-range pages', () => {
  const firstPage = paginatePosts(posts, 1, 2)
  const lastPage = paginatePosts(posts, 9, 2)

  assert.deepEqual(firstPage.posts, posts.slice(0, 2))
  assert.equal(firstPage.pageCount, 2)
  assert.equal(firstPage.startIndex, 1)
  assert.equal(firstPage.endIndex, 2)
  assert.deepEqual(lastPage.posts, [posts[2]])
  assert.equal(lastPage.page, 2)
  assert.equal(lastPage.startIndex, 3)
  assert.equal(lastPage.endIndex, 3)
})

test('handles empty pagination results', () => {
  assert.deepEqual(paginatePosts([], 1, 4), {
    posts: [],
    page: 1,
    pageCount: 0,
    startIndex: 0,
    endIndex: 0,
  })
})
