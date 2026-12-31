const {
    body,
} = require('express-validator');

const sanitizeUser = [
    (req, res, next) => {
        req.originalSanitizedInput = { ...req.body };
        next();
    },
    body('name')
        .trim()
        .escape(),
    body('email')
        .trim()
        .normalizeEmail(),
    body('age')
        .trim()
        .toInt(),
    body('bio')
        .trim()
        .escape(),
];

module.exports = sanitizeUser;
