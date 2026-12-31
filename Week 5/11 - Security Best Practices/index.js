require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const { rateLimit } = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(express.json({ limit: '100kb' }));

const allowedOrigins = new Set(
    (process.env.ALLOWED_ORIGINS || 'http://localhost:3000,http://localhost:5173')
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean),
);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
            callback(null, true);
            return;
        }

        callback(new Error('Origin is not allowed by CORS.'));
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}));

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        error: 'Too many requests. Try again later.',
    },
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        error: 'Too many login attempts. Try again later.',
    },
});

app.use('/api', apiLimiter);

app.get('/', (req, res) => {
    res.json({
        message: 'Security Best Practices lesson',
        routes: [
            'GET /api/security',
            'GET /api/security/headers',
            'GET /api/security/limited',
            'POST /api/security/login',
        ],
    });
});

app.get('/api/security', (req, res) => {
    res.json({
        message: 'Helmet, CORS, and rate limiting are active.',
        corsAllowedOrigins: [...allowedOrigins],
        apiLimit: '100 requests per 15 minutes',
    });
});

app.get('/api/security/headers', (req, res) => {
    res.json({
        message: 'Inspect the response headers for Helmet security headers.',
    });
});

app.get('/api/security/limited', (req, res) => {
    res.json({
        message: 'This route is protected by the API rate limiter.',
    });
});

app.post('/api/security/login', loginLimiter, (req, res) => {
    res.status(401).json({
        error: 'Demonstration login failed.',
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    if (err.message === 'Origin is not allowed by CORS.') {
        return res.status(403).json({ error: err.message });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Unexpected server error.' });
});

app.listen(PORT, () => {
    console.log(`Security Best Practices lesson is running on http://localhost:${PORT}`);
});
