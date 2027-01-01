require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const connectToDatabase = require('./config/db');
const Student = require('./models/Student');

const app = express();
const DEFAULT_PORT = 3000;
const port = process.env.PORT === undefined ? DEFAULT_PORT : Number(process.env.PORT);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
}

app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
    res.json({
        message: 'Student CRUD Operations API',
        routes: [
            'GET /api/students',
            'GET /api/students/filter?name=...',
            'GET /api/students/:id',
            'POST /api/students',
            'PUT /api/students/:id',
            'DELETE /api/students/:id',
        ],
    });
});

async function findStudentwithFilter(req, res) {
    const filter = {};
    const stringFields = ['name', 'email', 'course'];
    const allowedFields = new Set([...stringFields, 'age']);
    const unsupportedFields = Object.keys(req.query).filter(
        (field) => !allowedFields.has(field),
    );

    if (unsupportedFields.length > 0) {
        return res.status(400).json({
            error: 'Unsupported student filter.',
            allowedFilters: [...allowedFields],
        });
    }

    for (const field of stringFields) {
        if (req.query[field] === undefined) {
            continue;
        }

        if (typeof req.query[field] !== 'string' || req.query[field].trim() === '') {
            return res.status(400).json({
                error: `Filter "${field}" must be a non-empty string.`,
            });
        }

        const value = req.query[field].trim();
        filter[field] = field === 'email' ? value.toLowerCase() : value;
    }

    if (req.query.age !== undefined) {
        const age = Number(req.query.age);

        if (!Number.isInteger(age) || age < 1 || age > 120) {
            return res.status(400).json({
                error: 'Filter "age" must be an integer from 1 to 120.',
            });
        }

        filter.age = age;
    }

    if (Object.keys(filter).length === 0) {
        return res.status(400).json({
            error: 'Provide at least one student filter: name, email, age, or course.',
        });
    }

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.json({
        students,
        count: students.length,
    });
}

async function findStudentbyID(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Student ID must be a valid MongoDB ObjectId.' });
    }

    const student = await Student.findById(req.params.id);

    if (!student) {
        return res.status(404).json({ error: 'No student found.' });
    }

    res.json(student);
}

app.get('/api/students/filter', findStudentwithFilter);

app.get('/api/students', async (req, res) => {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
});

app.get('/api/students/:id', findStudentbyID);

app.post('/api/students', async (req, res) => {
    const body = req.body ?? {};
    const student = await Student.create({
        name: body.name,
        email: body.email,
        age: body.age,
        course: body.course,
    });

    res.status(201).json(student);
});

app.put('/api/students/:id', async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Student ID must be a valid MongoDB ObjectId.' });
    }

    const student = await Student.findById(req.params.id);

    if (!student) {
        return res.status(404).json({ error: 'No student found.' });
    }

    const body = req.body ?? {};
    student.name = body.name;
    student.email = body.email;
    student.age = body.age;
    student.course = body.course;

    await student.save();
    res.json(student);
});

async function deleteStudentbyID(req, res) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ error: 'Student ID must be a valid MongoDB ObjectId.' });
    }

    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
        return res.status(404).json({ error: 'No student found.' });
    }

    res.json({
        message: 'Student deleted successfully.',
        student,
    });
}

app.delete('/api/students/:id', deleteStudentbyID);

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
            error: 'Student validation failed.',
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
        console.log(`CRUD Operations API is running on http://localhost:${port}`);
        console.log(`Connected to MongoDB database "${process.env.MONGODB_DB || 'mernCourse'}".`);
    });
}

startServer().catch((error) => {
    console.error('CRUD Operations setup failed:', error.message);
    process.exitCode = 1;
});
