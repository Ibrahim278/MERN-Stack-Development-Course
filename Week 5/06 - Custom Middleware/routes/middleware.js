const express = require('express');
const {
    createTask,
    getRequestInfo,
} = require('../controllers/middlewareController');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

router.get('/info', getRequestInfo);
router.post('/tasks', validateTask, createTask);

module.exports = router;
