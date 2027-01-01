require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const connectToDatabase = require('./config/db');

const app = express();
const DEFAULT_PORT = 3000;
const port = process.env.PORT === undefined ? DEFAULT_PORT : Number(process.env.PORT);
const databaseName = process.env.MONGODB_DB || 'mernCourse';

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
}

app.use(express.json({ limit: '100kb' }));

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Post title is required.'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters.'],
        maxlength: [120, 'Title cannot exceed 120 characters.'],
    },
    body: {
        type: String,
        required: [true, 'Post body is required.'],
        trim: true,
    },
    category: {
        type: String,
        required: [true, 'Post category is required.'],
        trim: true,
    },
    author: {
        type: String,
        trim: true,
        default: 'Ibrahim Irfan',
    },
}, {
    timestamps: true,
});

const Post = mongoose.model('Post', postSchema);

const StudentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Student name is required.'],
        trim: true,
        minlength: [2, 'Student name must be at least 2 characters.'],
        maxlength: [80, 'Student name cannot exceed 80 characters.'],
    },
    email: {
        type: String,
        required: [true, 'Student email is required.'],
        trim: true,
        lowercase: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Student email must be valid.'],
    },
    age: {
        type: Number,
        min: [1, 'Student age must be at least 1.'],
        max: [120, 'Student age cannot exceed 120.'],
    },
    course: {
        type: String,
        required: [true, 'Course name is required.'],
        trim: true,
    },
}, {
    timestamps: true,
});

const Student = mongoose.model('Student', StudentSchema);

app.get('/', (req, res) => {
    res.json({
        message: 'Schemas and Models lesson',
        routes: [
            'GET /api/posts',
            'GET /api/posts/:id',
            'POST /api/posts',
            'GET /api/students',
            'POST /api/students',
        ],
    });
});

app.get('/api/posts', async (req, res) => {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
});

app.get('/api/posts/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Post ID must be a valid MongoDB ObjectId.' });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
        return res.status(404).json({ error: 'No post found.' });
    }

    res.json(post);
});

app.post('/api/posts', async (req, res) => {
    const post = await Post.create({
        title: req.body.title,
        body: req.body.body,
        category: req.body.category,
        author: req.body.author,
    });

    res.status(201).json(post);
});

app.get('/api/students', async (req, res) => {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
});

app.post('/api/students', async (req, res) => {
    const student = await Student.create({
        name: req.body.name,
        email: req.body.email,
        age: req.body.age,
        course: req.body.course,
    });

    res.status(201).json(student);
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
            error: 'Document validation failed.',
            details: Object.values(err.errors).map((fieldError) => ({
                field: fieldError.path,
                message: fieldError.message,
            })),
        });
    }

    console.error(err.stack || err);
    res.status(500).json({ error: 'Unexpected server error.' });
});

async function startServer() {
    await connectToDatabase();
    app.listen(port, () => {
        console.log(`Schemas and Models lesson is running on http://localhost:${port}`);
        console.log(`Connected to MongoDB database "${databaseName}".`);
    });
}

startServer().catch((error) => {
    console.error('Schemas and Models setup failed:', error.message);
    process.exitCode = 1;
});
