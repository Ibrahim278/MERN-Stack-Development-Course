const express = require('express');
const { uploadImage } = require('../controllers/uploadController');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/image', upload.single('image'), uploadImage);

module.exports = router;
