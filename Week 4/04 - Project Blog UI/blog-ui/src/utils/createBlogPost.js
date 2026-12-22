export function createBlogPost(draft, id) {
  const wordCount = draft.detail.trim().split(/\s+/).length
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200))

  return {
    id,
    title: draft.title.trim(),
    body: draft.body.trim(),
    detail: draft.detail.trim(),
    category: draft.category.trim(),
    author: 'Ibrahim Irfan',
    readTime: `${readMinutes} min read`,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Abstract AI neural network visualization',
  }
}
