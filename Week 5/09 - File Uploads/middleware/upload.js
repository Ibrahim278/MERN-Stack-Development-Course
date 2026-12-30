const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const multer = require('multer');

const allowedTypes = new Set(['image/jpeg', 'image/png']);
const fileSizeLimit = 2 * 1024 * 1024;
const uploadDirectory = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
    destination(req, file, callback) {
        fs.mkdir(uploadDirectory, { recursive: true }, (error) => {
            callback(error, uploadDirectory);
        });
    },
    filename(req, file, callback) {
        const extension = file.mimetype === 'image/png' ? '.png' : '.jpg';
        callback(null, `${randomUUID()}${extension}`);
    },
});

const fileFilter = (req, file, callback) => {
    callback(null, allowedTypes.has(file.mimetype));
};

const upload = multer({
    storage,
    limits: {
        fileSize: fileSizeLimit,
        files: 5,
    },
    fileFilter,
});

module.exports = upload;
