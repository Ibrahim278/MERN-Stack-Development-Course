const multer = require('multer');

function uploadErrorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
            return res.status(413).json({ error: 'Image must be 2 MB or smaller.' });
        }

        return res.status(400).json({ error: 'Upload request is invalid.' });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Unable to save the uploaded image.' });
}

module.exports = uploadErrorHandler;
