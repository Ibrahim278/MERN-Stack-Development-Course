const fs = require('node:fs/promises');

function isSupportedImage(buffer) {
    const isPng = buffer.length >= 8
        && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const isJpeg = buffer.length >= 3
        && buffer[0] === 0xff
        && buffer[1] === 0xd8
        && buffer[2] === 0xff;

    return isPng || isJpeg;
}

async function uploadImage(req, res, next) {
    if (!req.file) {
        return res.status(400).json({
            error: 'Attach a PNG or JPEG file using the "image" field.',
        });
    }

    try {
        const fileContents = await fs.readFile(req.file.path);

        if (!isSupportedImage(fileContents)) {
            await fs.unlink(req.file.path);
            return res.status(415).json({
                error: 'The uploaded file content is not a valid PNG or JPEG signature.',
            });
        }
    } catch (error) {
        return next(error);
    }

    res.status(201).json({
        message: 'Image uploaded successfully.',
        originalName: req.file.originalname,
        filename: req.file.filename,
        mimeType: req.file.mimetype,
        size: req.file.size,
    });
}

async function uploadPhotos(req, res, next) {
    const files = req.files ?? [];

    if (files.length === 0) {
        return res.status(400).json({
            error: 'Attach one or more PNG or JPEG files using the "photos" field.',
        });
    }

    try {
        for (const file of files) {
            const fileContents = await fs.readFile(file.path);

            if (!isSupportedImage(fileContents)) {
                await Promise.all(files.map((uploadedFile) => fs.unlink(uploadedFile.path)));
                return res.status(415).json({
                    error: 'One or more uploaded files do not have a valid PNG or JPEG signature.',
                });
            }
        }
    } catch (error) {
        return next(error);
    }

    res.status(201).json({
        message: 'Photos uploaded successfully.',
        photos: files.map((file) => ({
            originalName: file.originalname,
            filename: file.filename,
            mimeType: file.mimetype,
            size: file.size,
        })),
    });
}

module.exports = {
    uploadImage,
    uploadPhotos,
};
