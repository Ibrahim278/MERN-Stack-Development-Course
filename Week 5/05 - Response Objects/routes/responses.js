const express = require('express');
const {
    createResponse,
    redirectToJson,
    sendHeaderResponse,
    sendJsonResponse,
    sendTextResponse,
} = require('../controllers/responseController');

const router = express.Router();

router.get('/json', sendJsonResponse);
router.get('/text', sendTextResponse);
router.get('/headers', sendHeaderResponse);
router.get('/redirect', redirectToJson);
router.post('/', createResponse);

module.exports = router;
