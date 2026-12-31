# Project Blog API

This lesson turns the blog data and behavior from the Week 4 Project Blog UI
into an Express API.

The [`data/posts.js`](./data/posts.js) module contains sample posts with the
same fields used by the UI: `id`, `title`, `body`, `detail`, `category`,
`author`, `readTime`, `image`, and `imageAlt`.

The [`controllers/postController.js`](./controllers/postController.js) module
contains the handlers. [`index.js`](./index.js) mounts them as routes.

## Run

```bash
npm install
npm start
```

The server listens on port `3000` by default.

## Routes

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/blogs` | Returns every blog post using the `getAllBlogs` controller. |
| `GET` | `/api/posts/all` | Returns every post without filtering or pagination. |
| `GET` | `/api/posts/search/title?title=AI` | Searches post titles case-insensitively. |
| `GET` | `/api/posts` | Lists posts with optional search, category, sort, and pagination. |
| `GET` | `/api/posts/categories` | Lists unique categories. |
| `GET` | `/api/posts/:id` | Gets one post. |
| `POST` | `/api/posts` | Creates a post. |
| `PUT` | `/api/posts/:id` | Replaces editable post fields. |
| `DELETE` | `/api/posts/:id` | Deletes a post. |

The `GET /api/posts` response includes `count` (and `total`) for all posts
matching the search and category filters before pagination. `posts.length`
is only the number returned on the current page.

`GET /api/posts/:id` returns the matching post object. If the ID does not
exist, it returns status `404` with:

```json
{
  "error": "No post found."
}
```

## Examples

```bash
curl http://localhost:3000/api/blogs

curl http://localhost:3000/api/posts/all

curl http://localhost:3000/api/posts

curl "http://localhost:3000/api/posts?query=AI&category=Generative%20AI&page=1&pageSize=3"

curl "http://localhost:3000/api/posts/search/title?title=responsible%20AI"

curl http://localhost:3000/api/posts/categories

curl http://localhost:3000/api/posts/1
```

Create a post:

```bash
curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Building a blog API",
    "body": "An Express API can serve reusable blog content.",
    "detail": "The controller validates the request, creates a read time, and stores the post in the in-memory lesson data.",
    "category": "Web Development"
  }'
```

Update and delete require the generated post ID:

```bash
curl -X PUT http://localhost:3000/api/posts/7 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated blog API lesson",
    "body": "Updated summary",
    "detail": "Updated detail text for the project blog API.",
    "category": "Web Development"
  }'

curl -X DELETE http://localhost:3000/api/posts/7
```

The data array is in memory. Restarting the server restores the original
posts. Production applications should replace it with a database and use
authentication, authorization, validation, and error middleware.
