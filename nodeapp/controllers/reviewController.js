const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, '..', 'reviewsData.json');
let reviewsData = [];

// ✅ Safe Read
try {
    if (fs.existsSync(dataFilePath)) {
        const rawData = fs.readFileSync(dataFilePath, 'utf-8');
        reviewsData = rawData ? JSON.parse(rawData) : [];
    } else {
        fs.writeFileSync(dataFilePath, '[]');
        reviewsData = [];
    }
} catch (err) {
    console.error("Error reading reviews JSON:", err.message);
    reviewsData = [];
}

// ✅ Save
const saveReviewsData = () => {
    try {
        fs.writeFileSync(dataFilePath, JSON.stringify(reviewsData, null, 2));
    } catch (err) {
        console.error("Error saving reviews:", err.message);
    }
};

// ✅ Add Review
const addReview = (req, res) => {
    try {
        const { userId, animalId, rating, comment } = req.body;

        const newReview = {
            id: Date.now().toString(),
            userId,
            animalId,
            rating,
            comment
        };

        reviewsData.push(newReview);
        saveReviewsData();

        return res.status(201).json({
            error: false,
            message: "Review added successfully",
            data: newReview
        });

    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// ✅ Get All Reviews
const getAllReviews = (req, res) => {
    return res.status(200).json({
        error: false,
        message: "All reviews fetched",
        data: reviewsData
    });
};

// ✅ Get Review by ID
const getReviewById = (req, res) => {
    const { id } = req.params;

    const review = reviewsData.find(r => r.id === id);

    if (!review) {
        return res.status(404).json({
            error: true,
            message: `No review found with ID ${id}`
        });
    }

    return res.status(200).json({
        error: false,
        data: review
    });
};

// ✅ Get Reviews by User ID
const getReviewsByUserId = (req, res) => {
    const { userId } = req.params;

    const filtered = reviewsData.filter(r => r.userId === userId);

    return res.status(200).json({
        error: false,
        data: filtered
    });
};

// ✅ Get Reviews by Animal ID
const getReviewsByAnimalId = (req, res) => {
    const { animalId } = req.params;

    const filtered = reviewsData.filter(r => r.animalId === animalId);

    return res.status(200).json({
        error: false,
        data: filtered
    });
};

// ✅ Update Review
const updateReview = (req, res) => {
    const { id } = req.params;
    const index = reviewsData.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: true,
            message: "Review not found"
        });
    }

    reviewsData[index] = { ...reviewsData[index], ...req.body };
    saveReviewsData();

    return res.status(200).json({
        error: false,
        message: "Review updated",
        data: reviewsData[index]
    });
};

// ✅ Delete Review
const deleteReview = (req, res) => {
    const { id } = req.params;
    const index = reviewsData.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: true,
            message: "Review not found"
        });
    }

    const deleted = reviewsData.splice(index, 1)[0];
    saveReviewsData();

    return res.status(200).json({
        error: false,
        message: "Review deleted",
        data: deleted
    });
};

// ✅ Export
module.exports = {
    addReview,
    getAllReviews,
    getReviewById,
    getReviewsByUserId,
    getReviewsByAnimalId,
    updateReview,
    deleteReview
};