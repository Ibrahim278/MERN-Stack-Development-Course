function getRequestInfo(req, res) {
    res.json({
        message: 'Global custom middleware ran before this controller.',
        requestId: req.requestId,
        requestReceivedAt: req.requestReceivedAt,
    });
}

function createTask(req, res) {
    res.status(201).json({
        message: 'Task title passed route middleware validation.',
        title: req.validatedTaskTitle,
        requestId: req.requestId,
    });
}

module.exports = {
    createTask,
    getRequestInfo,
};
