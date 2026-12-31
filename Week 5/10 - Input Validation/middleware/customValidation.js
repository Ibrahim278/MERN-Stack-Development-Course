const {
    body,
    validationResult,
} = require('express-validator');

const reservedUsernames = new Set(['admin', 'root', 'support']);

const customValidation = [
    body('username')
        .trim()
        .notEmpty().withMessage('Username is required.')
        .custom((value) => !reservedUsernames.has(value.toLowerCase()))
        .withMessage('Username is reserved.')
        .custom((value) => /^[a-zA-Z0-9_]+$/.test(value))
        .withMessage('Username may contain only letters, numbers, and underscores.'),
    body('password')
        .notEmpty().withMessage('Password is required.')
        .custom((value, { req }) => {
            const username = typeof req.body.username === 'string'
                ? req.body.username.toLowerCase()
                : '';
            return username === '' || !value.toLowerCase().includes(username);
        })
        .withMessage('Password must not contain the username.'),
    body('confirmPassword')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('Confirm password must match password.'),
    body('age')
        .custom((value) => Number.isInteger(Number(value)) && Number(value) >= 18)
        .withMessage('Age must be an integer of 18 or greater.')
        .toInt(),
    (req, res, next) => {
        const result = validationResult(req);

        if (!result.isEmpty()) {
            return res.status(400).json({
                error: 'Custom validation failed.',
                errors: result.array().map((item) => ({
                    field: item.path,
                    message: item.msg,
                    value: item.value,
                })),
            });
        }

        next();
    },
];

module.exports = customValidation;
