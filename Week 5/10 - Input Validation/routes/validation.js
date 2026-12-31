const express = require('express');
const {
    checkSchema,
    matchedData,
    param,
    query,
    validationResult,
} = require('express-validator');
const validateUser = require('../middleware/validateUser');
const sanitizeUser = require('../middleware/sanitizeUser');
const customValidation = require('../middleware/customValidation');

const router = express.Router();

function sendValidationErrors(req, res, next) {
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
}

router.post('/manual', (req, res) => {
    const errors = [];
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const age = Number(req.body.age);

    if (name.length < 2) {
        errors.push({ field: 'name', message: 'Name must contain at least 2 characters.' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push({ field: 'email', message: 'Email must be a valid email address.' });
    }

    if (!Number.isInteger(age) || age < 18 || age > 120) {
        errors.push({ field: 'age', message: 'Age must be an integer from 18 to 120.' });
    }

    if (errors.length > 0) {
        return res.status(400).json({
            error: 'Validation failed.',
            errors,
        });
    }

    res.status(201).json({
        message: 'Manual validation passed.',
        user: { name, email, age },
    });
});

router.post('/users', validateUser, (req, res) => {
    const { name, email, age, role } = matchedData(req);

    res.status(201).json({
        message: 'Express Validator chain passed.',
        user: { name, email, age, role },
    });
});

router.post('/sanitize', sanitizeUser, (req, res) => {
    const data = matchedData(req);

    res.status(200).json({
        message: 'Sanitized data is ready to use.',
        before: req.originalSanitizedInput,
        sanitized: data,
    });
});

router.post('/custom', customValidation, (req, res) => {
    const data = matchedData(req);

    res.status(201).json({
        message: 'Custom validation passed.',
        user: data,
    });
});

const registrationSchema = {
    name: {
        in: ['body'],
        trim: true,
        notEmpty: { errorMessage: 'Name is required.' },
        isLength: {
            options: { min: 2, max: 50 },
            errorMessage: 'Name must be 2 to 50 characters.',
        },
    },
    email: {
        in: ['body'],
        trim: true,
        notEmpty: { errorMessage: 'Email is required.' },
        isEmail: { errorMessage: 'Email must be a valid email address.' },
        normalizeEmail: true,
    },
    password: {
        in: ['body'],
        isLength: {
            options: { min: 8, max: 72 },
            errorMessage: 'Password must be 8 to 72 characters.',
        },
    },
    role: {
        in: ['body'],
        isIn: {
            options: [['student', 'instructor', 'admin']],
            errorMessage: 'Role must be student, instructor, or admin.',
        },
    },
};

router.post('/users/schema', checkSchema(registrationSchema), sendValidationErrors, (req, res) => {
    const { name, email, role } = matchedData(req);

    res.status(201).json({
        message: 'Check-schema validation passed.',
        user: { name, email, role },
    });
});

router.get(
    '/users/:id',
    param('id')
        .trim()
        .isInt({ min: 1 }).withMessage('User ID must be a positive integer.')
        .toInt(),
    sendValidationErrors,
    (req, res) => {
        const { id } = matchedData(req);
        res.json({ message: 'Valid user ID.', id });
    },
);

router.get(
    '/search',
    query('term')
        .trim()
        .notEmpty().withMessage('Search term is required.')
        .bail()
        .isLength({ min: 2, max: 100 }).withMessage('Search term must be 2 to 100 characters.')
        .escape(),
    query('limit')
        .optional()
        .isInt({ min: 1, max: 50 }).withMessage('Limit must be an integer from 1 to 50.')
        .toInt(),
    sendValidationErrors,
    (req, res) => {
        const data = matchedData(req);
        res.json({
            message: 'Search parameters are valid.',
            term: data.term,
            limit: data.limit ?? 10,
        });
    },
);

module.exports = router;
