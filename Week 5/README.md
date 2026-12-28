# Week 5 — Express Routing

Week 5 introduces server-side routing with Express. A route connects an HTTP
method and URL path to a handler that processes the request and sends a
response. The [`01 - Routing Basics`](./01%20-%20Routing%20Basics/) lesson
covers individual route handlers; [`02 - Express Router`](./02%20-%20Express%20Router/)
shows how to organize related routes into separate modules.

## Learning goals

By the end of this lesson, you should be able to:

- Define route handlers with Express methods such as `get` and `post`.
- Read a dynamic path value from `req.params`.
- Read optional query-string values from `req.query`.
- Parse a JSON request body and access it through `req.body`.
- Return JSON, set an HTTP status code, and handle unmatched routes.
- Group related routes with `express.Router()` and mount them at a shared path.

## Routing basics

A route is matched using both its HTTP method and path. For example,
`app.get('/about', handler)` handles `GET /about`, while `app.post('/users',
handler)` handles `POST /users`. The handler receives the request (`req`) and
response (`res`).

The lesson's `express.json()` middleware parses incoming JSON bodies before
the route handler runs. Route handlers can then use:

- **`req.params`** for values embedded in a route path, such as the `id` in
  `/users/:id`.
- **`req.query`** for values in the query string, such as `term` in
  `/search?term=express`.
- **`req.body`** for data sent in a JSON request body.

## Routes in the lesson

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/` | Returns a welcome message. |
| `GET` | `/about` | Returns an about-page message. |
| `GET` | `/search?term=express` | Reads the optional `term` query value and returns it as JSON. |
| `GET` | `/users/:id` | Reads the user ID from the URL and returns it as JSON. |
| `POST` | `/users` | Accepts JSON and returns it with status `201 Created`. |
| Any unmatched request | — | Returns status `404 Not Found` as JSON. |

The `POST /users` example only echoes the submitted data; it does not save a
user to a database.

## Express Router

As an application gains endpoints, keeping every handler in `index.js` makes
the server harder to navigate. `express.Router()` creates a small, modular
route handler that can be defined in its own file and mounted by the main
application.

In the [`02 - Express Router`](./02%20-%20Express%20Router/) lesson,
`routes/products.js` and `routes/users.js` each create and export a router.
`index.js` imports and mounts them:

```js
app.use('/api/products', productsRouter);
app.use('/api/users', usersRouter);
```

Each router defines paths relative to its mount point. For example,
`router.get('/:id', handler)` in `routes/products.js` handles
`GET /api/products/1`; the mount path and router path combine to make the full
URL. The `id` is available as `req.params.id`.

The lesson uses small in-memory arrays to demonstrate list and detail routes:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/products` | Returns the example product list. |
| `GET` | `/api/products/:id` | Returns one product or a product-specific `404`. |
| `GET` | `/api/users` | Returns the example user list. |
| `GET` | `/api/users/:id` | Returns one user or a user-specific `404`. |
| Any unmatched request | — | Returns the application's `404` JSON response. |

These example arrays are stored only in memory and reset when the server
restarts; the lesson does not connect to a database.

## Run the lesson

Each lesson is a separate Express app. From the repository root, enter the
lesson folder, install its dependencies, and start its server:

```bash
cd "Week 5/01 - Routing Basics"
npm install
npm start
```

For the router lesson, use:

```bash
cd "Week 5/02 - Express Router"
npm install
npm start
```

Both servers listen on port `3000` by default. Set the `PORT` environment
variable to use another port.
