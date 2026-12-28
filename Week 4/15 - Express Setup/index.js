const express = require('express');
const path = require('node:path');

const app = express();
const PORT = process.env.PORT || 3000;

// Custom middleware: log each request, then pass control to the next handler.
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Built-in middleware: parse JSON and HTML form request bodies.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Built-in middleware: serve files from the public directory under /static.
app.use('/static', express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.get('/api/greeting', (req, res) => {
    const name = req.query.name || 'World';
    res.json({ message: `Hello, ${name}!` });
});

app.get('/api/users/:id', (req, res) => {
    res.json({ userId: req.params.id });
});

app.post('/api/echo', (req, res) => {
    res.status(201).json({
        message: 'JSON body received',
        body: req.body,
    });
});

app.post('/api/form', (req, res) => {
    res.status(201).json({
        message: 'Form body received',
        body: req.body,
    });
});

// Example error route: passing an error skips normal middleware and routes.
app.get('/api/error', (req, res, next) => {
    next(new Error('Example route error'));
});

// Keep the 404 handler after all routes so unmatched requests reach it.
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error middleware uses four arguments and belongs after routes and 404 handling.
app.use((err, req, res, next) => {
    console.error(err.stack);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
