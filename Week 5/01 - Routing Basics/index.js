const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to the routing basics lesson.');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.get('/search', (req, res) => {
    const term = req.query.term || '';
    res.json({ term });
});

app.get('/users/:id', (req, res) => {
    res.json({ userId: req.params.id });
});

app.post('/users', (req, res) => {
    res.status(201).json({
        message: 'User received',
        user: req.body,
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});