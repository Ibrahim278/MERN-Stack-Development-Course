function validationErrorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Unexpected server error.' });
}

module.exports = validationErrorHandler;
