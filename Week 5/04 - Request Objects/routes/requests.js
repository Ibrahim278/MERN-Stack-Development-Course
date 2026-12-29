const express = require('express');
const {
    createRequestEcho,
    getRequestDetails,
} = require('../controllers/requestController');

const router = express.Router();

router.get('/:id', getRequestDetails);
router.post('/', createRequestEcho);

module.exports = router;
