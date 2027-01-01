const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required.'],
        trim: true,
        minlength: [2, 'Product name must be at least 2 characters.'],
        maxlength: [120, 'Product name cannot exceed 120 characters.'],
    },
    category: {
        type: String,
        required: [true, 'Product category is required.'],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
        default: '',
    },
    price: {
        type: Number,
        required: [true, 'Product price is required.'],
        min: [0, 'Product price cannot be negative.'],
    },
    stock: {
        type: Number,
        min: [0, 'Stock cannot be negative.'],
        default: 0,
    },
    active: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);
