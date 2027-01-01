# CRUD Operations with Express and Mongoose

This lesson implements Create, Read, Update, and Delete operations for
students using an Express API and a Mongoose model.

## Setup and run

```bash
cp .env.example .env
npm install
npm start
```

The sample `.env.example` URI uses local MongoDB. Replace `MONGODB_URI` with
your own MongoDB Atlas URI if you use Atlas. Keep the actual `.env` file and
database credentials private.

## Student API routes

| Method | Route | CRUD action |
|---|---|---|
| `POST` | `/api/students` | Creates a student. |
| `GET` | `/api/students` | Reads all students. |
| `GET` | `/api/students/filter?course=MERN%20Stack` | Filters students by `name`, `email`, `age`, and/or `course`. |
| `GET` | `/api/students/:id` | Reads one student by MongoDB ObjectId. |
| `PUT` | `/api/students/:id` | Replaces the student's editable fields. |
| `DELETE` | `/api/students/:id` | Deletes a student. |

The schema in [`models/Student.js`](./models/Student.js) defines required
fields, trimming, email normalization, and validation rules. The connection
module in [`config/db.js`](./config/db.js) reads database settings. Routes and
error handling are in [`index.js`](./index.js). `findStudentbyID` handles
`GET /api/students/:id`, validates the ObjectId, returns `404` if no student
exists, and otherwise returns the matching student. `deleteStudentbyID`
handles `DELETE /api/students/:id`, validates the ObjectId, and returns the
deleted student or `404` when it does not exist.

Create a student:

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ADA@example.com","age":36,"course":"MERN Stack"}'
```

Search using one or more exact-match filters:

```bash
curl "http://localhost:3000/api/students/filter?course=MERN%20Stack&age=36"
```

Email filter values are normalized to lowercase. At least one supported filter
is required; unsupported or invalid filter values return `400`.

Use the returned `_id` for read, update, and delete requests:

```bash
curl http://localhost:3000/api/students/<student-id>

curl -X PUT http://localhost:3000/api/students/<student-id> \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","age":37,"course":"Advanced MERN"}'

curl -X DELETE http://localhost:3000/api/students/<student-id>
```

Invalid IDs return `400`; valid IDs without a matching student return `404`.
Schema validation errors return `400` with field-specific details.
