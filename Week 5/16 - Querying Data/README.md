# Querying Data with Express and Mongoose

This lesson queries product documents with the `Product` Mongoose model.

## Setup and run

```bash
cp .env.example .env
npm install
npm start
```

The sample `.env.example` URI uses local MongoDB. Replace `MONGODB_URI` with
your own MongoDB Atlas URI if you use Atlas. Keep the actual `.env` file and
database credentials private.

## Product routes

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/products` | Queries products with optional filters, sorting, and pagination. |
| `GET` | `/api/products/:id` | Finds one product by MongoDB ObjectId. |
| `POST` | `/api/products` | Creates a product so query examples can be tried. |

`GET /api/products` supports these query parameters:

- `category`: exact category match.
- `minPrice` and `maxPrice`: inclusive price range using `$gte` and `$lte`.
- `inStock`: `true` finds products with stock; `false` finds products with no stock.
- `sortBy`: `name`, `category`, `price`, `stock`, or `createdAt`.
- `order`: `asc` or `desc`.
- `page` and `limit`: pagination; `limit` is capped at 100.

The route calls `Product.find()` when no filters are provided, which returns
all products. When filters are supplied, it calls `Product.find(filter)` to
return only matching documents; both forms can be chained with sorting and
pagination.

Examples:

```bash
curl "http://localhost:3000/api/products?category=Electronics&minPrice=50&maxPrice=500"

curl "http://localhost:3000/api/products?inStock=true&sortBy=price&order=asc&page=1&limit=5"

curl http://localhost:3000/api/products/<product-id>
```

Create sample product documents before querying:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Wireless Keyboard","category":"Electronics","description":"Compact keyboard","price":79.99,"stock":12}'
```

The response contains the current page's `count`, total matching records in
`total`, and pagination details. Invalid query values return `400`; invalid
ObjectIds return `400`, and IDs without a matching product return `404`.

The product schema is in [`models/Products.js`](./models/Products.js), the
database connection is in [`config/db.js`](./config/db.js), and the API routes
are in [`index.js`](./index.js).
