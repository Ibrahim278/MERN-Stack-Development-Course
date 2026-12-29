function validateTask(req, res, next) {
    const title = req.body?.title;

    if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({
            error: 'Task title is required.',
            requestId: req.requestId,
        });
    }

    req.validatedTaskTitle = title.trim();
    next();
}

module.exports = validateTask;
