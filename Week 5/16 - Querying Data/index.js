require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const connectToDatabase = require('./config/db');
const Product = require('./models/Products');

const app = express();
const DEFAULT_PORT = 3000;
const port = process.env.PORT === undefined ? DEFAULT_PORT : Number(process.env.PORT);
const allowedFilters = new Set([
    'category',
    'minPrice',
    'maxPrice',
    'inStock',
    'sortBy',
    'order',
    'page',
    'limit',
]);
const sortableFields = new Set(['name', 'category', 'price', 'stock', 'createdAt']);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
}

app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
    res.json({
        message: 'Product Querying Data API',
        routes: [
            'GET /api/products',
            'GET /api/products/:id',
            'POST /api/products',
        ],
    });
});

app.get('/api/products', async (req, res) => {
    const unsupportedFilters = Object.keys(req.query).filter(
        (field) => !allowedFilters.has(field),
    );

    if (unsupportedFilters.length > 0) {
        return res.status(400).json({
            error: 'Unsupported product query parameter.',
            allowedParameters: [...allowedFilters],
        });
    }

    const filter = {};

    if (req.query.category !== undefined) {
        if (typeof req.query.category !== 'string' || req.query.category.trim() === '') {
            return res.status(400).json({ error: 'Category must be a non-empty string.' });
        }

        filter.category = req.query.category.trim();
    }

    for (const field of ['minPrice', 'maxPrice']) {
        if (req.query[field] === undefined) {
            continue;
        }

        const value = Number(req.query[field]);

        if (!Number.isFinite(value) || value < 0) {
            return res.status(400).json({
                error: `${field} must be a non-negative number.`,
            });
        }

        filter.price ??= {};
        filter.price[field === 'minPrice' ? '$gte' : '$lte'] = value;
    }

    if (filter.price?.$gte !== undefined
        && filter.price.$lte !== undefined
        && filter.price.$gte > filter.price.$lte) {
        return res.status(400).json({
            error: 'minPrice cannot be greater than maxPrice.',
        });
    }

    if (req.query.inStock !== undefined) {
        if (req.query.inStock !== 'true' && req.query.inStock !== 'false') {
            return res.status(400).json({ error: 'inStock must be true or false.' });
        }

        filter.stock = req.query.inStock === 'true' ? { $gt: 0 } : 0;
    }

    const sortBy = req.query.sortBy === undefined ? 'createdAt' : req.query.sortBy;
    const order = req.query.order === undefined ? 'desc' : req.query.order;

    if (typeof sortBy !== 'string' || !sortableFields.has(sortBy)) {
        return res.status(400).json({
            error: 'sortBy must be name, category, price, stock, or createdAt.',
        });
    }

    if (order !== 'asc' && order !== 'desc') {
        return res.status(400).json({ error: 'order must be asc or desc.' });
    }

    const page = req.query.page === undefined ? 1 : Number(req.query.page);
    const limit = req.query.limit === undefined ? 10 : Number(req.query.limit);

    if (!Number.isInteger(page) || page < 1) {
        return res.status(400).json({ error: 'page must be a positive integer.' });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({ error: 'limit must be an integer from 1 to 100.' });
    }

    const sort = { [sortBy]: order === 'asc' ? 1 : -1 };
    const productQuery = Object.keys(filter).length === 0
        ? Product.find()
        : Product.find(filter);
    const [products, total] = await Promise.all([
        productQuery
            .sort(sort)
            .skip((page - 1) * limit)
            .limit(limit),
        Product.countDocuments(filter),
    ]);

    res.json({
        products,
        count: products.length,
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
    });
});

app.get('/api/products/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Product ID must be a valid MongoDB ObjectId.' });
    }

    const product = await Product.findById(req.params.id);

    if (!product) {
        return res.status(404).json({ error: 'No product found.' });
    }

    res.json(product);
});

app.post('/api/products', async (req, res) => {
    const body = req.body ?? {};
    const product = await Product.create({
        name: body.name,
        category: body.category,
        description: body.description,
        price: body.price,
        stock: body.stock,
        active: body.active,
    });

    res.status(201).json(product);
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
            error: 'Product validation failed.',
            details: Object.values(err.errors).map((fieldError) => ({
                field: fieldError.path,
                message: fieldError.message,
            })),
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Request body must contain valid JSON.' });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Unexpected server error.' });
});

async function startServer() {
    await connectToDatabase();
    app.listen(port, () => {
        console.log(`Querying Data API is running on http://localhost:${port}`);
        console.log(`Connected to MongoDB database "${process.env.MONGODB_DB || 'mernCourse'}".`);
    });
}

startServer().catch((error) => {
    console.error('Querying Data setup failed:', error.message);
    process.exitCode = 1;
});
