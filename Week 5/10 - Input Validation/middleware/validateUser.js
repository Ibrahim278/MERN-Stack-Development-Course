const {
    body,
    validationResult,
} = require('express-validator');

const validateUser = [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required.')
        .bail()
        .isLength({ min: 2, max: 50 }).withMessage('Name must be 2 to 50 characters.')
        .custom((value) => !/\s{2,}/.test(value))
        .withMessage('Name must not contain repeated whitespace.'),
    body('email')
        .trim()
        .notEmpty().withMessage('Email is required.')
        .bail()
        .isEmail().withMessage('Email must be a valid email address.')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 8, max: 72 }).withMessage('Password must be 8 to 72 characters.')
        .matches(/[A-Z]/).withMessage('Password must contain an uppercase letter.')
        .matches(/[0-9]/).withMessage('Password must contain a number.'),
    body('confirmPassword')
        .custom((value, { req }) => value === req.body.password)
        .withMessage('Confirm password must match password.'),
    body('age')
        .optional({ values: 'falsy' })
        .isInt({ min: 18, max: 120 }).withMessage('Age must be an integer from 18 to 120.')
        .toInt(),
    body('role')
        .isIn(['student', 'instructor', 'admin']).withMessage('Role must be student, instructor, or admin.'),
    (req, res, next) => {
        const result = validationResult(req);

        if (!result.isEmpty()) {
            return res.status(400).json({
                error: 'Validation failed.',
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

module.exports = validateUser;
