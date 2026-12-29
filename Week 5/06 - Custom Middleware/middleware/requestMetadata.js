const { randomUUID } = require('node:crypto');

function requestMetadata(req, res, next) {
    req.requestId = randomUUID();
    req.requestReceivedAt = new Date().toISOString();
    res.set('X-Request-Id', req.requestId);

    next();
}

module.exports = requestMetadata;
