function getRequestDetails(req, res) {
    res.json({
        method: req.method,
        url: req.originalUrl,
        params: req.params,
        query: req.query,
        headers: {
            accept: req.get('accept'),
            userAgent: req.get('user-agent'),
            requestId: req.get('x-request-id'),
        },
    });
}

function createRequestEcho(req, res) {
    res.status(201).json({
        method: req.method,
        contentType: req.get('content-type'),
        body: req.body,
    });
}

module.exports = {
    createRequestEcho,
    getRequestDetails,
};
