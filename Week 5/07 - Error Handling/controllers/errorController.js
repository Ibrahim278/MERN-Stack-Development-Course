const AppError = require('../middleware/AppError');
const createHttpError = require('http-errors');

function calculateDiscount(req, res, next) {
    const price = Number(req.query.price);
    const percent = Number(req.query.percent);

    if (
        !Number.isFinite(price)
        || price < 0
        || !Number.isFinite(percent)
        || percent < 0
        || percent > 100
    ) {
        return next(new AppError('Provide a non-negative price and a percent from 0 to 100.', 400));
    }

    const discountAmount = price * (percent / 100);

    res.json({
        price,
        percent,
        discountAmount,
        finalPrice: price - discountAmount,
    });
}

function getExampleItem(req, res, next) {
    if (req.params.id !== '1') {
        return next(new AppError('Example item not found.', 404));
    }

    res.json({ id: 1, name: 'Example item' });
}

function getHttpErrorsExampleItem(req, res, next) {
    if (req.params.id !== '1') {
        return next(createHttpError(404, 'Example item not found (http-errors).'));
    }

    res.json({ id: 1, name: 'Example item from http-errors route' });
}

function triggerRuntimeError(req, res) {
    throw new Error('Demonstration runtime error.');
}

async function triggerAsyncError(req, res) {
    throw new Error('Demonstration asynchronous error.');
}

async function triggerAsyncErrorWithTryCatch(req, res, next) {
    try {
        await Promise.reject(new Error('Demonstration async error caught with try-catch.'));
    } catch (error) {
        return next(error);
    }
}

module.exports = {
    calculateDiscount,
    getExampleItem,
    getHttpErrorsExampleItem,
    triggerAsyncError,
    triggerAsyncErrorWithTryCatch,
    triggerRuntimeError,
};
