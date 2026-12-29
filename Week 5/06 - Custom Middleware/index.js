const express = require('express');
const requestLogger = require('./middleware/requestLogger');
const requestMetadata = require('./middleware/requestMetadata');
const middlewareRouter = require('./routes/middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(requestLogger);
app.use(requestMetadata);
app.use(express.json());
app.use('/api/middleware', middlewareRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
