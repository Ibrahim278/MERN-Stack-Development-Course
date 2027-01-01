# Week 5 — Express Routing

Week 5 introduces server-side routing with Express. A route connects an HTTP
method and URL path to a handler that processes the request and sends a
response. The [`01 - Routing Basics`](./01%20-%20Routing%20Basics/) lesson
covers individual handlers; [`02 - Express Router`](./02%20-%20Express%20Router/)
organizes related routes; [`03 - Controller Patterns`](./03%20-%20Controller%20Patterns/)
separates route definitions from request handling; [`04 - Request Objects`](./04%20-%20Request%20Objects/)
and [`05 - Response Objects`](./05%20-%20Response%20Objects/) explore the
request-response cycle; [`06 - Custom Middleware`](./06%20-%20Custom%20Middleware/)
demonstrates reusable request processing; [`07 - Error Handling`](./07%20-%20Error%20Handling/)
covers JavaScript and Express errors; [`08 - Environment Variables`](./08%20-%20Environment%20Variables/)
shows external configuration; and [`09 - File Uploads`](./09%20-%20File%20Uploads/)
demonstrates receiving and validating image uploads with Multer;
[`10 - Input Validation`](./10%20-%20Input%20Validation/) covers manual checks
and Express Validator; [`11 - Security Best Practices`](./11%20-%20Security%20Best%20Practices/)
covers Helmet, CORS, and rate limiting; [`12 - Project Blog API`](./12%20-%20Project%20Blog%20API/)
connects the Week 4 blog UI to an Express CRUD API; and
[`13 - MongoDB Setup`](./13%20-%20MongoDB%20Setup/) connects a Node.js
application to MongoDB; [`14 - Schemas and Models`](./14%20-%20Schemas%20and%20Models/)
introduces Mongoose schemas and models; and
[`15 - CRUD Operations`](./15%20-%20CRUD%20Operations/) implements a student
CRUD API with Mongoose; and
[`16 - Querying Data`](./16%20-%20Querying%20Data/) practices filtering,
sorting, and paginating product documents.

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
- Distinguish syntax, logical, and runtime errors, and centralize Express
  error responses with error-handling middleware.
- Read runtime configuration from environment variables and load local
  development settings with `dotenv`.
- Receive multipart file uploads, apply upload limits and validation, and
  store files under generated server-side names.
- Validate route parameters, query values, and JSON request bodies before
  processing them.
- Use Express Validator chains, schemas, sanitizers, `validationResult`, and
  `matchedData` to return structured validation errors.
- Configure Helmet, CORS, and rate limiting to reduce common web security
  risks and protect public endpoints.
- Build a complete Project Blog API using blog data and controller patterns.
- Connect a Node.js application to MongoDB with the official driver and
  understand how Mongoose provides an optional modeling layer.
- Define Mongoose schemas and models, validate documents, and use model methods
  from Express routes.
- Implement Create, Read, Update, and Delete API routes backed by MongoDB.
- Query product documents with filters, comparison operators, sorting, and
  pagination.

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

## Error handling

Errors can occur while writing code, while calculating a result, or while the
application is running. The
[`07 - Error Handling`](./07%20-%20Error%20Handling/) lesson shows Express
error middleware and demonstrates how these error categories differ:

- **Syntax errors** violate JavaScript grammar, such as
  `const total = ;`. The JavaScript parser reports the file and location, and
  the invalid program or module cannot run. Find the reported line and correct
  the syntax; Express route error middleware cannot catch a syntax error that
  prevents the server from starting.
- **Logical errors** let code run but produce the wrong result. For example,
  `price - percent` is not the correct way to apply a percentage discount.
  Tests and checking expected results help locate the faulty calculation.
  The lesson's discount route uses
  `price * (percent / 100)` and returns the discount and final price.
- **Runtime errors** occur during execution, such as trying to use a missing
  value or an unexpected failure in a route. Synchronous errors thrown by
  Express handlers and rejected promises in Express 5 are forwarded to
  error-handling middleware. Call `next(err)` to explicitly pass an error
  through the middleware chain.

### Error-handling middleware

Express error-handling middleware centralizes how errors become HTTP
responses. Its four-argument signature, `(err, req, res, next)`, distinguishes
it from ordinary middleware. Use `next(err)` to transfer control to the next
error handler; Express skips the remaining ordinary middleware and routes.
In Express 5, rejected promises from async route handlers are forwarded
automatically.

### Async errors and `try...catch`

An error thrown inside an `async` function becomes a rejected promise. Express
5 forwards rejected route-handler promises to error middleware automatically,
as shown by `GET /api/errors/async`. In older Express versions, or when you
want to handle an operation explicitly, use `try...catch` around awaited work
and pass the caught error to `next(err)`:

```js
async function loadData(req, res, next) {
    try {
        const result = await fetchData();
        res.json(result);
    } catch (error) {
        return next(error);
    }
}
```

The lesson's `GET /api/errors/async-try-catch` demonstrates this explicit
pattern with a rejected promise. Calling `next(error)` transfers control to
the centralized error middleware; do not send another response after passing
the error onward. A `try...catch` catches rejected promises only when their
work is awaited (or their rejection is explicitly handled), so un-awaited
promises can still become unhandled rejections.

### Custom errors with `AppError`

A custom error class can attach application-specific information to an error.
The lesson's `middleware/AppError.js` extends JavaScript's built-in `Error`
with an HTTP status code, so controllers can pass expected failures—such as
invalid input or a missing item—to error middleware without constructing
ad-hoc error objects:

```js
class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.name = 'AppError';
        this.statusCode = statusCode;
    }
}

return next(new AppError('Example item not found.', 404));
```

The custom error is for expected, operational failures with a safe response
message and status (typically `4xx`). Unexpected errors remain ordinary
`Error` objects; the error handler logs them and returns a generic `500`
instead of exposing internal details. In the lesson, the handler identifies
these intentional errors with `err instanceof AppError`.

### HTTP errors with the `http-errors` package

The [`http-errors`](https://www.npmjs.com/package/http-errors) package creates
standard HTTP error objects with a status code and an `expose` flag. It is
useful when a route needs a common HTTP error such as `400 Bad Request` or
`404 Not Found`, without defining a new subclass for each status:

```js
const createHttpError = require('http-errors');

return next(createHttpError(404, 'Example item not found.'));
```

The lesson uses this package in
`GET /api/errors/package-errors/items/:id`. Its error middleware recognizes
package errors with `createHttpError.isHttpError(err)` and returns the message
only when `err.expose` is true. This prevents internal `5xx` error details
from being sent to clients. `AppError` remains useful when an application
needs its own error metadata or custom handling; both approaches ultimately
flow through the same centralized Express error middleware.

The [`07 - Error Handling`](./07%20-%20Error%20Handling/) app registers its
handler after routes and the not-found handler:

```js
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);
```

The 404 handler is ordinary middleware for an unmatched URL, not an error
handler. By contrast, an error raised by a route or JSON body parser skips
ordinary route processing and reaches the error handler.

The lesson's `middleware/errorHandler.js` demonstrates the central pattern:

```js
function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({ error: err.message });
    }

    if (createHttpError.isHttpError(err) && err.expose) {
        return res.status(err.statusCode).json({ error: err.message });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Internal server error.' });
}
```

Expected `AppError` instances provide an intentional status and safe message;
unexpected errors are logged for server-side diagnosis and receive a generic
`500 Internal Server Error` response. The lesson separately maps malformed
JSON to `400 Bad Request`. If a response has already started, `res.headersSent`
means the handler must pass the error onward instead of trying to send a
second response.

Error middleware handles failures during request processing. It cannot catch
a syntax error that stops a JavaScript file from loading, and it cannot
recognize a logical error that returns an incorrect result without throwing;
those need syntax diagnostics and tests, respectively.

Try these routes while the lesson server is running:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/errors/discount?price=100&percent=15` | Calculates a 15% discount; invalid values return `400`. |
| `GET` | `/api/errors/items/1` | Returns the example item; other IDs return `404`. |
| `GET` | `/api/errors/package-errors/items/1` | Demonstrates an error created with the `http-errors` package; unknown IDs return `404`. |
| `GET` | `/api/errors/runtime` | Throws a synchronous demonstration error handled as `500`. |
| `GET` | `/api/errors/async` | Rejects an async handler promise to demonstrate Express 5 error forwarding. |
| `GET` | `/api/errors/async-try-catch` | Catches an awaited rejection and passes it to error middleware with `next(err)`. |
| Any unmatched request | — | Returns the application's `404` JSON response. |

## Environment variables

Environment variables let an application read configuration from its runtime
environment instead of hard-coding it in source files. They are useful for
values that vary between development, testing, and production, such as a
server port, environment name, or service configuration.

The [`08 - Environment Variables`](./08%20-%20Environment%20Variables/)
lesson uses Node's `process.env` and the `dotenv` package:

- `process.env.PORT` selects the listening port, with `3000` as the default.
  The lesson validates that a configured port is an integer from `1` to
  `65535` and reports invalid configuration rather than silently ignoring it.
- `process.env.APP_NAME` customizes the app's welcome message.
- `process.env.NODE_ENV` indicates the runtime environment; the lesson uses
  `development` if it is not configured.
- `require('dotenv').config()` loads key/value settings from a local `.env`
  file into `process.env` during development. Values already provided by the
  process environment take precedence.

Copy `.env.example` to `.env` to try local configuration. The repository
ignores `.env` so machine-specific values and secrets are not committed.
Commit only placeholder examples; do not put real passwords, API keys, or
other secrets in source code, `.env.example`, or Git history. In deployed
environments, configure secrets through the platform's environment or secret
manager. The `/config` example intentionally returns only non-secret lesson
settings; avoid exposing the complete `process.env` object in real routes.

The lesson's `GET /` route displays the configured app name and environment,
and `GET /config` displays those values plus the validated port.

## File uploads

HTML forms and clients send files as `multipart/form-data`, rather than JSON.
Express does not parse uploaded files by itself; the
[`09 - File Uploads`](./09%20-%20File%20Uploads/) lesson uses Multer
middleware to handle the multipart request before the route controller runs.

The upload middleware uses Multer's `diskStorage` with a 2 MB per-file size
limit and accepts JPEG or PNG images. The single-image route accepts one file
in the `image` field; `POST /upload/photos` accepts up to five files in
repeated `photos` fields. It creates the `uploads/` directory as needed and
assigns random server-side filenames. The controller checks file signatures
after storage and removes files with invalid signatures. Original filenames
are returned only as metadata and are never used to construct storage paths.
Multer errors such as file-size limits are converted into clear `400` or
`413` responses by upload error middleware.

Try the route with curl from the lesson folder:

```bash
curl -F "image=@/path/to/image.png" http://localhost:3000/api/uploads/image
```

The example does not expose uploaded files as public static content. MIME
types are client-provided and can be spoofed, so the example also checks PNG
or JPEG signature bytes. Signature checks are not complete file validation;
production applications should decode/validate content with a trusted parser
and consider malware scanning, quotas, authorization, and storage outside the
web root. The lesson's `.gitignore` excludes `uploads/` so user files are not
committed.

## Input validation

Input validation checks whether data from a client has the type, format,
range, and required presence expected by an application. It belongs at the
API boundary before a handler performs business logic or writes to storage.
The [`10 - Input Validation`](./10%20-%20Input%20Validation/) lesson separates
two approaches:

- **Manual validation** checks and normalizes values with JavaScript so
  students can see the underlying rules. It is useful for small inputs or
  highly custom rules, but repeated route logic can become difficult to
  maintain.
- **Express Validator** adds validation and sanitization middleware around
  Express request fields. It exposes `validationResult()` for collecting
  errors and `matchedData()` for returning only validated, sanitized values.

Validation and sanitization serve different purposes:

- Validation decides whether a value is acceptable.
- Sanitization transforms a value, such as trimming whitespace or normalizing
  an email address.
- A valid input is not necessarily trusted; authorization, database constraints,
  and object-level permissions must still be enforced.

Try these routes while the lesson server is running:

| Method | Path | Purpose |
|---|---|---|
| `POST` | `/api/validation/manual` | Uses JavaScript checks for required fields and an age range. |
| `POST` | `/api/validation/users` | Uses an Express Validator chain and returns formatted errors. |
| `POST` | `/api/validation/sanitize` | Trims, normalizes, converts, and escapes submitted values. |
| `POST` | `/api/validation/custom` | Uses application-specific custom validation rules. |
| `POST` | `/api/validation/users/schema` | Uses `checkSchema()` for reusable named-field rules. |
| `GET` | `/api/validation/users/:id` | Validates a numeric path parameter and sanitizes it. |
| `GET` | `/api/validation/search?term=express&limit=10` | Validates and transforms query parameters. |
| Any unmatched request | — | Returns the application's `404` JSON response. |

Example registration request:

```bash
curl -X POST http://localhost:3000/api/validation/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "  Ada Lovelace  ",
    "email": "ADA@Example.COM",
    "password": "Secure123",
    "confirmPassword": "Secure123",
    "age": "36",
    "role": "instructor"
  }'
```

Invalid requests return `400` with a field name and message for each failed
rule. Valid requests use `matchedData()` so only registered fields are passed
to downstream handlers.

### Reusable `validateUser`

The [`validateUser`](./10%20-%20Input%20Validation/middleware/validateUser.js)
module demonstrates extracting Express Validator rules into named reusable
middleware. The route applies the complete middleware array:

```js
router.post('/users', validateUser, (req, res) => {
    const data = matchedData(req);
    res.status(201).json({
        message: 'Express Validator chain passed.',
        user: data,
    });
});
```

`validateUser` chains rules for the name, email, password, confirmation,
age, and role fields. Its final middleware calls `validationResult(req)`;
failed rules produce a `400` response, while successful validation calls
`next()` and continues to the controller. This pattern keeps route files
readable and allows the same validation policy to be reused across routes.

### Sanitization

Sanitization transforms accepted input into a consistent representation.
The [`sanitizeUser`](/Users/ibrahimirfan/Desktop/Extracurricular Courses & Training/Course Content/IT /Virtual University of Pakistan/DigiSkills/Full Stack Development/MERN-Stack-Development-Course/Week 5/10 - Input Validation/middleware/sanitizeUser.js)
middleware demonstrates `.trim()`, `.normalizeEmail()`, `.toInt()`, and
`.escape()`. For example, `"  Ada Lovelace  "` becomes `"Ada Lovelace"`,
`"ADA@Example.COM"` becomes `"ada@example.com"`, `"36"` becomes the number
`36`, and HTML-sensitive characters are encoded for safe text representations.

Try the sanitization route:

```bash
curl -X POST http://localhost:3000/api/validation/sanitize \
  -H "Content-Type: application/json" \
  -d '{"name":"  Ada Lovelace  ","email":"ADA@Example.COM","age":"36","bio":"  HTML & JavaScript  "}'
```

Sanitization is not validation and does not replace authorization or output
encoding. It is best used with validation rules and `matchedData()` so only
known, transformed fields continue into application code.

### Custom validation

Custom validation uses `.custom()` for rules that have no built-in
Express Validator equivalent. Its callback receives the submitted value and
may return `true`, `false`, or a Promise. A callback with `{ req }` can also
compare fields in the same request:

```js
body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Confirm password must match password.');
```

The [`customValidation`](./10%20-%20Input%20Validation/middleware/customValidation.js)
middleware demonstrates:

- Rejecting reserved usernames.
- Accepting only letters, numbers, and underscores.
- Preventing a password from containing the username.
- Requiring password and confirmation values to match.
- Requiring an integer age of at least `18`.

Try a valid request:

```bash
curl -X POST http://localhost:3000/api/validation/custom \
  -H "Content-Type: application/json" \
  -d '{"username":"ada_learner","password":"Secure123","confirmPassword":"Secure123","age":"36"}'
```

Custom async validators may query a database to check uniqueness or existence.
They should be bounded by timeouts and should not replace server authorization,
database constraints, or race-safe checks for the final write.

## Project Blog API

The [`12 - Project Blog API`](./12%20-%20Project%20Blog%20API/) lesson continues
the Project Blog UI from
[`Week 4 - Project Blog UI`](../Week%204/04%20-%20Project%20Blog%20UI/).
It uses the UI's post fields and sample content as an in-memory Express API.

The API includes search, category filtering, sorting, pagination, and CRUD
handlers:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/posts` | Lists posts with optional `query`, `category`, `sort`, `page`, and `pageSize`. |
| `GET` | `/api/posts/search/title?title=AI` | Searches post titles case-insensitively. |
| `GET` | `/api/posts/categories` | Lists unique blog categories. |
| `GET` | `/api/posts/:id` | Returns one post. |
| `POST` | `/api/posts` | Creates a post. |
| `PUT` | `/api/posts/:id` | Updates an existing post. |
| `DELETE` | `/api/posts/:id` | Deletes a post. |

The posts-list response includes `count` for all records matching the filters
before pagination; `posts.length` is the number in the current page.

The [`data/posts.js`](./12%20-%20Project%20Blog%20API/data/posts.js) module holds
the sample post collection. The
[`postController.js`](./12%20-%20Project%20Blog%20API/controllers/postController.js)
module handles filtering, pagination, validation, and CRUD operations.
[`index.js`](./12%20-%20Project%20Blog%20API/index.js) mounts the controller
functions as Express routes.

Try a search and create a post:

```bash
curl "http://localhost:3000/api/posts?query=AI&category=All&page=1&pageSize=3"

curl "http://localhost:3000/api/posts/search/title?title=responsible%20AI"

curl -X POST http://localhost:3000/api/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Building a blog API",
    "body": "An Express API can serve reusable blog content.",
    "detail": "The controller validates the request and stores the post in memory.",
    "category": "Web Development"
  }'
```

The lesson data resets whenever the server restarts. A production API would
replace this array with a database and add authentication, authorization,
validated schemas, and centralized error handling.

## SQL databases vs NoSQL databases

SQL and NoSQL are different data models, not a simple choice between
"structured" and "unstructured" data. Both can enforce data quality, support
transactions, and scale; the differences below describe common patterns, not
absolute rules.

| Aspect | SQL databases | NoSQL document databases |
|---|---|---|
| Data model | Related rows in tables | Documents grouped into collections |
| Structure | Usually define tables and columns ahead of time | Often allow documents with varying fields; applications still define and validate their expected shape |
| Relationships | Foreign keys and joins are common | Embed related data or reference another document |
| Queries | SQL supports joins and expressive queries across tables | Query APIs vary by database; document queries often work directly on fields and nested values |
| Transactions | Commonly support transactions across related records | Capabilities vary; many document databases support transactions, though data modeling may reduce when they are needed |
| Typical fit | Interconnected data, reporting, and workflows needing relational integrity | Flexible document-shaped data, evolving fields, and access patterns centered on documents |

For example, a blog could use SQL tables for `posts`, `authors`, and
`categories`, connected by IDs and foreign keys. In a document database, a post
could be stored as one document with its category and author fields embedded,
or it could reference separate author and category documents.

Choose based on how the application reads and updates data, its consistency
and transaction requirements, query patterns, and operational constraints.
Neither model is universally faster or better, and many systems combine
relational and document-style storage where appropriate.

### When to use MongoDB

MongoDB may be a good fit when:

- Application data naturally groups into documents, such as blog posts,
  product catalogs, or user profiles.
- Fields evolve over time, while the application still validates and
  consistently manages each document shape.
- Common operations read or update a document and its closely related data
  together.
- The team wants to use JavaScript objects across a Node.js service and a
  document-oriented database.

Consider a relational database when data has many interconnected relationships,
queries rely heavily on joins, or the application benefits from relational
constraints and established reporting workflows. MongoDB supports transactions
too, but a workload that constantly spans many documents may warrant revisiting
the data model and comparing database options. Choose by workload and
operational needs rather than by the popularity of a stack.

## NoSQL concepts

NoSQL databases store and retrieve data using models other than traditional
relational tables. MongoDB is a document-oriented NoSQL database commonly used
with the MERN stack. It stores records as BSON documents in collections:

- A **document** is a record made of named fields and values. A blog post can
  be stored as one document.
- A **collection** groups related documents, similar in purpose to a table,
  but documents in a collection can have different fields.
- A document database has a **flexible schema**, not an absence of structure.
  Applications should still validate fields and keep document shapes
  consistent.

### MongoDB hierarchy

MongoDB data is organized from the deployment down to individual values:

```text
MongoDB deployment (or cluster)
└── Database
    └── Collection
        └── Document
            └── Field: value
```

- A **deployment** is a running MongoDB instance or cluster that hosts
  databases.
- A **database** groups collections for an application or domain.
- A **collection** groups related documents, such as `posts`.
- A **document** is one record in a collection.
- A **field** is a named value inside a document. Fields can contain scalar
  values, arrays, or nested documents.

For the blog API, one example path is
`mernBlog.posts -> document with _id -> title: "Building a blog API"`.
MongoDB adds an `_id` field to each document if one is not provided; it is the
document's unique identifier within the collection.

Example blog document:

```json
{
  "_id": "generated-by-mongodb",
  "title": "Building a blog API",
  "body": "An Express API can serve reusable blog content.",
  "detail": "A longer article body...",
  "category": "Web Development",
  "author": "Ibrahim Irfan",
  "readTime": "1 min read"
}
```

The current Project Blog API keeps these documents in a JavaScript array.
With MongoDB, the controller would instead call collection/model operations:

| API action | Typical database operation |
|---|---|
| List or search | `find()` |
| Get one by ID | `findOne()` or `findById()` |
| Create | `insertOne()` or `create()` |
| Update | `updateOne()` or `findByIdAndUpdate()` |
| Delete | `deleteOne()` or `findByIdAndDelete()` |

When designing documents, choose between **embedding** related data inside a
document and **referencing** a separate document by its ID. Embedding can make
related reads simple, but duplicates data and may cause documents to grow.
References reduce duplication and suit independently changing or shared
records, but may require additional queries. Choose based on how the
application reads and updates its data.

Indexes can speed up common lookups, such as searching by a frequently queried
field, but they require storage and add work to writes. Add indexes based on
actual query patterns and verify their performance.

## How MongoDB works with MERN

MongoDB is the data layer in MERN. Each part has a distinct responsibility:

| Technology | Responsibility |
|---|---|
| **MongoDB** | Stores application records as BSON documents in collections. |
| **Express** | Defines API routes and middleware for incoming HTTP requests. |
| **React** | Renders the user interface and sends requests to the API. |
| **Node.js** | Runs the server-side JavaScript application, including Express and database access code. |

A typical blog read follows this path:

```text
React UI
  -> HTTP request (for example, GET /api/posts)
  -> Express route and controller running on Node.js
  -> MongoDB driver or ODM (such as Mongoose)
  -> MongoDB collection
  -> JSON response
  -> React updates the UI
```

For a write, React sends form data to an API endpoint. The Express controller
validates and authorizes the request, then uses the MongoDB driver or an ODM
such as Mongoose to create or update a document. The server returns a JSON
response that React can use to update the page.

MongoDB stores BSON, while the API commonly exchanges JSON with the browser.
The driver or ODM handles conversion between database documents and
JavaScript objects; Express serializes response values as JSON. Mongoose is
optional: applications can also use the official MongoDB Node.js driver.

The React app should not connect directly to MongoDB. Keeping database access
on the server protects credentials and lets the API enforce validation,
authentication, authorization, and business rules. Store the connection URI
in server-side environment configuration or a secret manager, never in
frontend code or a public environment variable.

## MongoDB setup and Mongoose

The [`13 - MongoDB Setup`](./13%20-%20MongoDB%20Setup/) lesson demonstrates
connecting from Node.js with the official MongoDB driver. Its `index.js` reads
`MONGODB_URI` and the optional `MONGODB_DB` from environment variables,
connects with `MongoClient`, and sends a `ping` command to check the connection.

Run the lesson from its folder:

```bash
cd "Week 5/13 - MongoDB Setup"
npm install
npm start
```

The ignored local `.env` file should contain key-value settings, not JavaScript
code:

```env
MONGODB_URI=mongodb+srv://<username>:<encoded-password>@<cluster-host>/<database>
MONGODB_DB=mernCourse
```

Replace the placeholders with the connection details from MongoDB Atlas or
your local MongoDB server. URL-encode special characters in the password.
Never commit `.env` or expose database credentials to the React client.

### Official driver and Mongoose

The official `mongodb` driver provides direct access to collections and
operations such as `find()`, `insertOne()`, and `updateOne()`. It is a good
choice when you want direct control over database queries and document
operations.

**Mongoose** is an Object Data Modeling (ODM) library built on the MongoDB
Node.js driver. It adds schemas, models, type casting, validation, and model
methods. A schema describes the expected shape of documents; a model provides
the interface for querying and changing a collection.

For example, a Mongoose model for blog posts could look like this:

```js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    body: { type: String, required: true, trim: true },
    detail: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    author: { type: String, required: true },
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);

async function findPostsByCategory(category) {
    return Post.find({ category });
}
```

To experiment with Mongoose, install it in a Node.js app with
`npm install mongoose`, then connect with `mongoose.connect()` using the same
server-side `MONGODB_URI`. The lesson's existing `index.js` uses the official
driver, so the Mongoose example is an alternative approach rather than code
already wired into that script.

## CRUD operations

The [`15 - CRUD Operations`](./15%20-%20CRUD%20Operations/) lesson builds an
Express API around the `Student` Mongoose model. CRUD stands for **Create,
Read, Update, and Delete**—the basic operations for managing persistent
records:

| CRUD action | HTTP method | Route | Mongoose operation |
|---|---|---|---|
| Create | `POST` | `/api/students` | `Student.create()` |
| Read all | `GET` | `/api/students` | `Student.find()` |
| Filter | `GET` | `/api/students/filter?course=MERN%20Stack` | `Student.find(filter)` |
| Read one | `GET` | `/api/students/:id` | `findStudentbyID` calls `Student.findById()` |
| Update | `PUT` | `/api/students/:id` | Load document, assign fields, then `.save()` |
| Delete | `DELETE` | `/api/students/:id` | `deleteStudentbyID` calls `Student.findByIdAndDelete()` |

The API validates MongoDB ObjectIds, returns `404` when a student does not
exist, and returns `400` for invalid request data. The `Student` schema
provides field-level validation. The lesson keeps the database connection in
`config/db.js` and the model in `models/Student.js`.

`findStudentbyID` handles the read-one route: it validates the ID, queries the
Student model, returns `404` when no record exists, and otherwise responds with
the student document.

`deleteStudentbyID` handles the delete route: it validates the ID, removes the
matching student with `Student.findByIdAndDelete()`, and returns `404` when no
student matches.

`findStudentwithFilter` accepts one or more exact-match query filters for
`name`, `email`, `age`, and `course`. It rejects empty filters, unsupported
fields, and invalid ages.

Run the lesson:

```bash
cd "Week 5/15 - CRUD Operations"
cp .env.example .env
npm install
npm start
```

Set `MONGODB_URI` in `.env` to your local MongoDB or Atlas URI. The `.env`
file is ignored by Git; do not commit credentials.

## Querying data

The [`16 - Querying Data`](./16%20-%20Querying%20Data/) lesson uses the
`Product` Mongoose model to practice MongoDB queries:

| Query pattern | Example |
|---|---|
| Match a category | `GET /api/products?category=Electronics` |
| Use a price range | `GET /api/products?minPrice=50&maxPrice=500` |
| Query stock | `GET /api/products?inStock=true` |
| Sort results | `GET /api/products?sortBy=price&order=asc` |
| Paginate results | `GET /api/products?page=2&limit=5` |
| Find by ObjectId | `GET /api/products/:id` |

The list endpoint builds a MongoDB filter from an allowlist of query
parameters and uses `Product.find()` to return all products or
`Product.find(filter)` to return matching products. It uses `$gte`/`$lte` for
price comparisons and applies `.sort()`, `.skip()`, and `.limit()` for ordered
pages. It reports both the current-page count and total matching documents.
`POST /api/products` lets you create documents to try the queries.

Run the lesson:

```bash
cd "Week 5/16 - Querying Data"
cp .env.example .env
npm install
npm start
```

Set `MONGODB_URI` in the lesson's `.env` file to your local MongoDB or Atlas
URI. Keep credentials out of source control.

## Security best practices

Express applications should use layered controls instead of relying on a
single security setting. The [`11 - Security Best Practices`](./11%20-%20Security%20Best%20Practices/)
lesson demonstrates:

- **Helmet** sets security-related HTTP headers to reduce risks such as MIME
  sniffing, clickjacking, and cross-origin information exposure.
- **CORS** controls which browser origins may read responses. Prefer an explicit
  allowlist over `origin: '*'` when credentials or private data are involved.
- **Rate limiting** limits repeated requests from a client to reduce abuse,
  brute-force attempts, and accidental traffic spikes.

Install the middleware packages and start the lesson:

```bash
cd "Week 5/11 - Security Best Practices"
npm install
npm start
```

Helmet should usually be registered before application routes:

```js
const helmet = require('helmet');

app.use(helmet());
```

Configure CORS with an origin allowlist rather than enabling every origin:

```js
const cors = require('cors');

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
            callback(null, true);
            return;
        }

        callback(new Error('Origin is not allowed by CORS.'));
    },
    methods: ['GET', 'POST'],
    credentials: true,
}));
```

Register a limiter on routes that need protection:

```js
const { rateLimit } = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
});

app.use('/api', limiter);
```

Try the lesson routes:

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/security` | Confirms the active security middleware configuration. |
| `GET` | `/api/security/headers` | Returns a response with Helmet security headers. |
| `GET` | `/api/security/limited` | Demonstrates a route protected by rate limiting. |
| `POST` | `/api/security/login` | Demonstrates stricter limiting for a login-like endpoint. |

The lesson's in-memory limiter is suitable for learning and one-process
applications. Production deployments should use a shared, persistent store
such as Redis and should account for trusted reverse proxies. Trusting the
rightmost forwarded IP alone is not sufficient; configure Express proxy trust
only for proxies you control.

Security middleware is defense in depth. It does not replace authentication,
authorization, input validation, secure cookies, password hashing, HTTPS,
dependency updates, secret management, logging, or regular security reviews.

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

```bash
cd "Week 5/07 - Error Handling"
npm install
npm start
```

```bash
cd "Week 5/08 - Environment Variables"
npm install
npm start
```

Copy `.env.example` to `.env` in the lesson folder to customize its local
settings. `npm start` can also read `PORT`, `APP_NAME`, and `NODE_ENV` directly
from the shell environment.

For file uploads:

```bash
cd "Week 5/09 - File Uploads"
npm install express multer
npm start
```

For input validation:

```bash
cd "Week 5/10 - Input Validation"
npm install express express-validator
npm start
```

For security best practices:

```bash
cd "Week 5/11 - Security Best Practices"
npm install
npm start
```

For the Project Blog API:

```bash
cd "Week 5/12 - Project Blog API"
npm install
npm start
```

For MongoDB setup:

```bash
cd "Week 5/13 - MongoDB Setup"
npm install
npm start
```

For schemas and models:

```bash
cd "Week 5/14 - Schemas and Models"
npm install
npm start
```

The schemas and models lesson uses Mongoose and reads `MONGODB_URI`,
`MONGODB_DB`, and `PORT` from its ignored `.env` file. Its sample URI targets
local MongoDB; change it to your own Atlas URI if using MongoDB Atlas. In
`index.js`, `StudentSchema` demonstrates required fields, trimming, type
validation, and value constraints, and the `Student` model backs
`GET /api/students` and `POST /api/students`. The
[`config/db.js`](./14%20-%20Schemas%20and%20Models/config/db.js) module reads
the MongoDB settings and establishes the Mongoose connection.

For CRUD operations:

```bash
cd "Week 5/15 - CRUD Operations"
cp .env.example .env
npm install
npm start
```

The CRUD lesson uses its own `.env` configuration and exposes the student
create, read, update, and delete routes documented above.

For querying data:

```bash
cd "Week 5/16 - Querying Data"
cp .env.example .env
npm install
npm start
```

The querying lesson uses a `Product` model and query parameters for category,
price range, stock, sort order, and pagination.

Each server listens on port `3000` by default. Run one lesson server at a time,
or set the `PORT` environment variable to use another port.