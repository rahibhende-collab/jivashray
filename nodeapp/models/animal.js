const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
    animalName: {
        type: String,
        required: true,
        trim: true
    },
    breed: {
        type: String,
        required: false,
        default: 'Unknown'
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    stockQuantity: {
        type: Number,
        required: true,
        min: 0
    },
    category: {
        type: String,
        required: true
    },
    coverImage: {
        type: String,
        required: true
    }
});

module.exports = mongoose.model('Animal', animalSchema);
