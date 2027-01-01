const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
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

module.exports = mongoose.model('Student', studentSchema);
