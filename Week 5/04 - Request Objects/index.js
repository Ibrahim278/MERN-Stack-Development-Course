const express = require('express');
const requestsRouter = require('./routes/requests');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/requests', requestsRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
