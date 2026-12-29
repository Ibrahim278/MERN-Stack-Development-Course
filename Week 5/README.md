# Week 5 — Express Routing

Week 5 introduces server-side routing with Express. A route connects an HTTP
method and URL path to a handler that processes the request and sends a
response. The [`01 - Routing Basics`](./01%20-%20Routing%20Basics/) lesson
covers individual route handlers; [`02 - Express Router`](./02%20-%20Express%20Router/)
organizes related routes into separate modules; and
[`03 - Controller Patterns`](./03%20-%20Controller%20Patterns/) separates
route definitions from request-handling functions;
[`04 - Request Objects`](./04%20-%20Request%20Objects/) explores the
information Express makes available on each request;
[`05 - Response Objects`](./05%20-%20Response%20Objects/) demonstrates how
Express sends results back to clients; and
[`06 - Custom Middleware`](./06%20-%20Custom%20Middleware/) shows how to run
reusable request-processing functions before route controllers.

## Learning goals

By the end of these lessons, you should be able to:

- Define route handlers with Express methods such as `get` and `post`.
- Read a dynamic path value from `req.params`.
- Read optional query-string values from `req.query`.
- Parse a JSON request body and access it through `req.body`.
- Return JSON, set an HTTP status code, and handle unmatched routes.
- Group related routes with `express.Router()` and mount them at a shared path.
- Separate route matching from controller request and response handling.
- Inspect request method, URL, parameters, query values, headers, and body.
- Send response bodies, set status codes and headers, and redirect clients.
- Write middleware that examines or modifies requests, responds early, or
  passes control to the next middleware or route handler.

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

## Controller patterns

The [`03 - Controller Patterns`](./03%20-%20Controller%20Patterns/) lesson
builds on Express Router by moving request-handling functions into a
`controllers/` directory. This separates three responsibilities:

- **`index.js`** creates the Express application and mounts routers.
- **`routes/`** maps HTTP methods and paths to controller functions.
- **`controllers/`** handles each request, reads route parameters, and sends
  the response.

For example, the products router connects a route to its controller:

```js
router.get('/:id', getProductById);
```

The router determines which handler should run, while
`controllers/productsController.js` contains `getProductById`, which finds the
requested product and returns either the product or a `404` response. The
users routes follow the same pattern. This keeps route files focused on URL
structure and puts request/response logic in named, reusable functions.

The controller examples use in-memory arrays, so the data resets when the
server restarts. A larger application can move data access into a model or
service and have controllers coordinate that work.

## Request objects

In every Express route or controller, `req` is the incoming request object.
It provides details about what the client sent. The
[`04 - Request Objects`](./04%20-%20Request%20Objects/) lesson returns selected
request fields as JSON so you can inspect them:

- **`req.method`** is the HTTP method, such as `GET` or `POST`.
- **`req.originalUrl`** is the requested URL, including its query string.
- **`req.params`** contains values matched from named route segments, such as
  `:id`.
- **`req.query`** contains query-string values after `?`.
- **`req.get(name)`** reads a request header, such as `user-agent` or a custom
  `x-request-id`.
- **`req.body`** contains parsed request data when body-parsing middleware,
  such as `express.json()`, is configured before the route.

The request router is mounted at `/api/requests`. Its `GET /:id` route makes
the full URL `GET /api/requests/:id`; try
`/api/requests/42?source=lesson` to see the path parameter and query value
separately. Send `POST /api/requests` with a JSON body to see the parsed body
and content-type header. The POST example echoes the body and does not persist
it. Treat request data as untrusted input in real applications; validate it
before using it.

## Response objects

In an Express handler, `res` is the response object used to send data back to
the client. The
[`05 - Response Objects`](./05%20-%20Response%20Objects/) lesson demonstrates
common response methods:

- **`res.status(code)`** sets the HTTP status code, such as `200 OK` or
  `201 Created`.
- **`res.json(data)`** serializes a value as JSON and sends it.
- **`res.send(data)`** sends a response body; **`res.type(type)`** can set its
  content type.
- **`res.set(name, value)`** adds a response header.
- **`res.redirect(code, path)`** sends a redirect response to another URL.

These methods can be chained when useful, as in
`res.status(201).json({ received: req.body })`. Sending a response completes
that request: each handler should send or pass control onward, not try to send
multiple responses. The response lesson's endpoints are mounted at
`/api/responses`: `/json`, `/text`, `/headers`, and `/redirect` demonstrate
different response types; `POST /api/responses` returns the submitted JSON
with status `201 Created`. The POST example does not persist the data.

## Custom middleware

Middleware is a function that runs during the request-response cycle. In
Express, a middleware function receives `req`, `res`, and `next`. It can
inspect or add request information, perform work such as logging, send a
response and stop processing, or call `next()` to pass control onward.

The [`06 - Custom Middleware`](./06%20-%20Custom%20Middleware/) lesson
demonstrates two application-wide middleware functions registered in
`index.js` with `app.use()`:

- `requestLogger` records each request's method, URL, response status, and
  elapsed time when the response finishes. It calls `next()` so the request
  can continue.
- `requestMetadata` adds a unique request ID and receive timestamp to `req`,
  and sets an `X-Request-Id` response header before calling `next()`.

Middleware order matters: the application installs these functions and
`express.json()` before mounting the lesson router, so routes and controllers
can use the request metadata and parsed JSON body. The `POST /tasks` route also
uses `validateTask` as route-specific middleware. It rejects a missing or
blank task title with `400 Bad Request`; otherwise, it stores a trimmed title
on `req.validatedTaskTitle` and calls `next()` to reach the controller.

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/middleware/info` | Returns metadata added by global middleware. |
| `POST` | `/api/middleware/tasks` | Validates a JSON `title` before the controller returns `201 Created`. |
| Any unmatched request | — | Returns the application's `404` JSON response. |

This illustrates that middleware can be global or attached to a route, and
that a middleware which sends a response must not call `next()` afterward.
The example validates input but does not save tasks.

## Run the lesson

Each lesson is a separate Express app. From the repository root, enter the
lesson folder, install its dependencies, and start its server:

```bash
cd "Week 5/01 - Routing Basics"
npm install
npm start
```

For the router and controller lessons, use:

```bash
cd "Week 5/02 - Express Router"
npm install
npm start
```

```bash
cd "Week 5/03 - Controller Patterns"
npm install
npm start
```

```bash
cd "Week 5/04 - Request Objects"
npm install
npm start
```

```bash
cd "Week 5/05 - Response Objects"
npm install
npm start
```

```bash
cd "Week 5/06 - Custom Middleware"
npm install
npm start
```

Each server listens on port `3000` by default. Run one lesson server at a time,
or set the `PORT` environment variable to use another port.