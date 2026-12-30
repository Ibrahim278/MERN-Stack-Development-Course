class AppError extends Error {
    constructor(message, statusCode) {
        super(message);

        if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
            throw new RangeError('AppError statusCode must be an integer from 400 to 599.');
        }

        this.name = 'AppError';
        this.statusCode = statusCode;
    }
}

module.exports = AppError;
