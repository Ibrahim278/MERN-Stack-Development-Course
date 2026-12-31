const express = require('express');
const validationRouter = require('./routes/validation');
const validationErrorHandler = require('./middleware/validationErrorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        message: 'Input Validation lesson',
        routes: [
            'POST /api/validation/manual',
            'POST /api/validation/users',
            'POST /api/validation/sanitize',
            'POST /api/validation/custom',
            'POST /api/validation/users/schema',
            'GET /api/validation/users/:id',
            'GET /api/validation/search?term=express&limit=10',
        ],
    });
});

app.use('/api/validation', validationRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use(validationErrorHandler);

app.listen(PORT, () => {
    console.log(`Input Validation lesson is running on http://localhost:${PORT}`);
});
