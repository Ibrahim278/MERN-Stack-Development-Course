function sendJsonResponse(req, res) {
    res.status(200).json({
        message: 'This response contains JSON.',
        status: 200,
    });
}

function sendTextResponse(req, res) {
    res.type('text').send('This response contains plain text.');
}

function sendHeaderResponse(req, res) {
    res.set('X-Lesson', 'Response Objects');
    res.status(200).json({ message: 'Inspect the X-Lesson response header.' });
}

function createResponse(req, res) {
    res.status(201).json({
        message: 'Request received; this example does not save data.',
        received: req.body,
    });
}

function redirectToJson(req, res) {
    res.redirect(302, '/api/responses/json');
}

module.exports = {
    createResponse,
    redirectToJson,
    sendHeaderResponse,
    sendJsonResponse,
    sendTextResponse,
};
