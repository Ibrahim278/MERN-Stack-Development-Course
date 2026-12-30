const AppError = require('./AppError');
const createHttpError = require('http-errors');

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

    if (
        err instanceof SyntaxError
        && err.status === 400
        && err.type === 'entity.parse.failed'
    ) {
        return res.status(400).json({ error: 'Request body must contain valid JSON.' });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Internal server error.' });
}

module.exports = errorHandler;
