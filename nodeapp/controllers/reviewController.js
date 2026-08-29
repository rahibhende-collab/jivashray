const Review = require('../models/review');
const mongoose = require('mongoose');

// ✅ Add Review
const addReview = async (req, res) => {
    try {
        const { userId, animalId, rating, comment } = req.body;

        if (!userId || !animalId || !rating || !comment) {
            return res.status(400).json({ error: true, message: "All fields are required." });
        }

        const newReview = await Review.create({
            user: new mongoose.Types.ObjectId(userId),
            plant: new mongoose.Types.ObjectId(animalId),
            rating,
            reviewText: comment
        });

        return res.status(201).json({
            error: false,
            message: "Review added successfully",
            data: newReview
        });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Get All Reviews (with user and animal populated)
const getAllReviews = async (req, res) => {
    try {
        const reviews = await Review.find({})
            .populate('user', 'username email')
            .populate('plant', 'animalName coverImage category');

        return res.status(200).json({
            error: false,
            message: "All reviews fetched",
            data: reviews
        });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Get Review by ID
const getReviewById = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id)
            .populate('user', 'username email')
            .populate('plant', 'animalName coverImage');

        if (!review) {
            return res.status(404).json({ error: true, message: `No review found with ID ${req.params.id}` });
        }

        return res.status(200).json({ error: false, data: review });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Get Reviews by User ID
const getReviewsByUserId = async (req, res) => {
    try {
        const reviews = await Review.find({ user: req.params.userId })
            .populate('plant', 'animalName coverImage category price');

        return res.status(200).json({ error: false, data: reviews });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Get Reviews by Animal ID
const getReviewsByAnimalId = async (req, res) => {
    try {
        const reviews = await Review.find({ plant: req.params.animalId })
            .populate('user', 'username');

        return res.status(200).json({ error: false, data: reviews });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Update Review
const updateReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const updated = await Review.findByIdAndUpdate(
            req.params.id,
            { rating, reviewText: comment },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ error: true, message: "Review not found" });
        }

        return res.status(200).json({ error: false, message: "Review updated", data: updated });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Delete Review
const deleteReview = async (req, res) => {
    try {
        const deleted = await Review.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ error: true, message: "Review not found" });
        }

        return res.status(200).json({ error: false, message: "Review deleted", data: deleted });
    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

module.exports = {
    addReview,
    getAllReviews,
    getReviewById,
    getReviewsByUserId,
    getReviewsByAnimalId,
    updateReview,
    deleteReview
};