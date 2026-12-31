# Input Validation with Express Validator

This lesson demonstrates input validation at the API boundary. It includes
manual JavaScript validation and middleware-based validation from
`express-validator`.

## Run

```bash
npm install
npm start
```

The server listens on port `3000` by default.

## Manual validation

`POST /api/validation/manual` uses JavaScript type checks, trimming, a regular
expression, and numeric range checks. This example makes the basic validation
process visible but should be replaced or composed with shared rules in larger
applications.

```bash
curl -X POST http://localhost:3000/api/validation/manual \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada","email":"ADA@example.com","age":36}'
```

## Express Validator chains

`POST /api/validation/users` chains rules for the JSON body:

- `trim()` removes surrounding whitespace.
- `notEmpty()` requires a value.
- `isEmail()` verifies email format.
- `normalizeEmail()` transforms the email to a normalized value.
- `isLength()` limits string length.
- `isInt()` validates numeric strings and ranges.
- `toInt()` converts a valid value to a number.
- `isIn()` allows only named role values.
- `custom()` compares password and confirmation values.

```bash
curl -X POST http://localhost:3000/api/validation/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ADA@Example.COM","password":"Secure123","confirmPassword":"Secure123","age":"36","role":"instructor"}'
```

## Reusable `validateUser` middleware

The [`middleware/validateUser.js`](./middleware/validateUser.js) module
exports a named `validateUser` middleware array. It keeps registration rules
out of the route file and runs every rule before the route controller:

```js
const validateUser = [
    body('name')
        .trim()
        .notEmpty()
        .isLength({ min: 2, max: 50 }),
    body('email')
        .trim()
        .isEmail()
        .normalizeEmail(),
    body('password')
        .isLength({ min: 8, max: 72 }),
    (req, res, next) => {
        const result = validationResult(req);

        if (!result.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed.',
                errors: result.array(),
            });
        }

        next();
    },
];

module.exports = validateUser;
```

The route applies the complete middleware array as one named unit:

```js
const validateUser = require('../middleware/validateUser');

router.post('/users', validateUser, (req, res) => {
    const data = matchedData(req);
    res.status(201).json({ message: 'User is valid.', user: data });
});
```

If a rule fails, `validateUser` sends `400` and does not call `next()`. When
all rules pass, it continues to the route handler.

## Sanitization

Sanitization transforms submitted data into a consistent representation. It
does not decide whether the original value is valid. Use validation and
sanitization together:

- `.trim()` removes whitespace from the beginning and end.
- `.normalizeEmail()` normalizes an email address.
- `.toInt()` converts an integer-like string to a JavaScript number.
- `.escape()` converts HTML-sensitive characters to entity names.
- `.default()` supplies a value when a field is missing.

The [`middleware/sanitizeUser.js`](./middleware/sanitizeUser.js) module
exports reusable `sanitizeUser` middleware:

```js
const sanitizeUser = [
    body('name').trim().escape(),
    body('email').trim().normalizeEmail(),
    body('age').trim().toInt(),
    body('bio').trim().escape(),
];

module.exports = sanitizeUser;
```

Try the sanitization route:

```bash
curl -X POST http://localhost:3000/api/validation/sanitize \
  -H "Content-Type: application/json" \
  -d '{"name":"  Ada Lovelace  ","email":"ADA@Example.COM","age":"36","bio":"  HTML & JavaScript  "}'
```

The response includes both the raw request fields and the sanitized fields.
Sanitization may change storage and display values, so the result should be
checked by validation rules first. `matchedData()` is useful after
sanitization because it returns the registered fields in their transformed
form.

## Custom validation

Custom validation uses `.custom()` when a built-in validator does not
describe the application's rule. A custom validator receives the submitted
value and a context containing the request.

```js
body('username')
    .trim()
    .custom((value) => /^[a-zA-Z0-9_]+$/.test(value))
    .withMessage('Username may contain only letters, numbers, and underscores.');
```

Rules can compare fields or inspect application state:

```js
body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Confirm password must match password.');
```

The [`middleware/customValidation.js`](./middleware/customValidation.js)
module demonstrates both value-only and cross-field rules:

- Rejects reserved usernames.
- Allows only letters, numbers, and underscores in a username.
- Rejects passwords that contain the username.
- Requires password and confirmation values to match.
- Requires an integer age of at least `18`.

Try a valid custom-validation request:

```bash
curl -X POST http://localhost:3000/api/validation/custom \
  -H "Content-Type: application/json" \
  -d '{"username":"ada_learner","password":"Secure123","confirmPassword":"Secure123","age":"36"}'
```

Try `admin` as the username or a password containing `admin` to receive
field-specific `400` responses. Custom async validators can also query a
database or external service and throw or return a rejected Promise when a
value is unavailable. Database checks should use timeouts and be kept out of
client-only validation.

## Schema and route validation

`POST /api/validation/users/schema` uses `checkSchema()` to place validation
rules in a configuration object. `GET /api/validation/users/:id` validates a
path parameter, and `GET /api/validation/search` validates query parameters.

```bash
curl http://localhost:3000/api/validation/users/42

curl "http://localhost:3000/api/validation/search?term=express&limit=10"
```

## Handling validation results

`validationResult(req)` collects failed rules. The shared
`sendValidationErrors` middleware returns status `400` with a field,
message, and submitted value for every error.

`matchedData(req)` returns fields that passed validation and sanitization.
Using matched data instead of reading the raw request body prevents unknown
fields and unsanitized values from moving into the rest of the application.

## Security notes

Client validation improves feedback but cannot replace server validation.
Sanitization prevents or limits some unsafe representations, but it is not
authorization or output encoding. Production applications should also enforce
database constraints, compare credentials securely, escape output in HTML
contexts, and apply authentication and object-level authorization.
