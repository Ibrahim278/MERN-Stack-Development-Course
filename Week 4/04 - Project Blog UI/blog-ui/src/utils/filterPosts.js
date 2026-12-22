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
