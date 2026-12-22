export function filterPosts(posts, query, category) {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  return posts.filter((post) => {
    const matchesQuery =
      normalizedQuery === '' ||
      post.title.toLocaleLowerCase().includes(normalizedQuery) ||
      post.body.toLocaleLowerCase().includes(normalizedQuery)
    const matchesCategory =
      category === 'All' || post.category === category

    return matchesQuery && matchesCategory
  })
}

export function sortPosts(posts, sortBy) {
  if (sortBy === 'oldest') {
    return [...posts].reverse()
  }

  if (sortBy === 'title-asc' || sortBy === 'title-desc') {
    const direction = sortBy === 'title-asc' ? 1 : -1
    return [...posts].sort(
      (first, second) =>
        direction * first.title.localeCompare(second.title, undefined, { sensitivity: 'base' }),
    )
  }

  return [...posts]
}

export function paginatePosts(posts, page, pageSize) {
  const pageCount = Math.ceil(posts.length / pageSize)
  const currentPage =
    pageCount === 0 ? 1 : Math.min(Math.max(1, page), pageCount)
  const startIndex = posts.length === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endIndex = Math.min(currentPage * pageSize, posts.length)

  return {
    // slice includes the start and excludes the end, returning at most pageSize posts.
    posts: posts.slice(startIndex - 1, endIndex),
    page: currentPage,
    pageCount,
    startIndex,
    endIndex,
  }
}
