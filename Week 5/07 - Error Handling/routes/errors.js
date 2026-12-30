const express = require('express');
const {
    calculateDiscount,
    getExampleItem,
    getHttpErrorsExampleItem,
    triggerAsyncError,
    triggerAsyncErrorWithTryCatch,
    triggerRuntimeError,
} = require('../controllers/errorController');

const router = express.Router();

router.get('/discount', calculateDiscount);
router.get('/items/:id', getExampleItem);
router.get('/package-errors/items/:id', getHttpErrorsExampleItem);
router.get('/runtime', triggerRuntimeError);
router.get('/async', triggerAsyncError);
router.get('/async-try-catch', triggerAsyncErrorWithTryCatch);

module.exports = router;
