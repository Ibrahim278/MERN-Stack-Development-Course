# Security Best Practices with Express

This lesson demonstrates three useful middleware protections:

- Helmet security headers
- Explicit CORS origin policy
- Rate limiting for API and login-like routes

## Run

```bash
npm install
npm start
```

The server listens on port `3000` by default. Copy `.env.example` to `.env`
and change `ALLOWED_ORIGINS` for browser origins approved to call the API.

## Helmet

Helmet registers middleware that sets security-related HTTP response headers.
This example uses Helmet's defaults. In production, configure policies for
the application's scripts, styles, images, fonts, and connections rather than
copying or disabling all security settings.

## CORS

The CORS middleware only allows the origins in `ALLOWED_ORIGINS`, plus
same-origin and server-to-server requests that do not send an `Origin` header.
Credentials are enabled explicitly. Browser applications must match the
allowed origin, `methods`, and `allowedHeaders` configuration.

Disallowed origins receive `403`; CORS is a browser access-control mechanism,
not authentication or authorization.

## Rate limiting

The `/api` limiter allows up to `100` requests in a 15-minute window. The
login-like `POST /api/security/login` route allows up to `5` failed requests
in a 15-minute window because `skipSuccessfulRequests` excludes successful
responses from that counter.

Rate-limit responses include standard rate-limit headers. The package's
in-memory store is per process and is reset when the server restarts. Use a
shared store for multiple application instances.

## Proxy configuration

Behind a reverse proxy, Express and the limiter need to agree on which IP
address to rate-limit. Configure proxy trust only for infrastructure you
control; do not trust arbitrary forwarded headers.

Example for a single trusted proxy:

```js
app.set('trust proxy', 1);
```

## Try it

```bash
curl -i http://localhost:3000/api/security/headers

curl -i -H "Origin: http://localhost:5173" \
  http://localhost:3000/api/security

curl -i -X POST http://localhost:3000/api/security/login
```

For a blocked CORS example:

```bash
curl -i -H "Origin: https://blocked.example" \
  http://localhost:3000/api/security
```
