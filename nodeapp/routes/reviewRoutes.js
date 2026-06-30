// const express = require('express');
// const router = express.Router();
// const reviewController = require('../controllers/reviewController');

// router.get('/', reviewController.getAllReviews);
// router.get('/:id', reviewController.getReviewById);
// router.get('/user/:userId', reviewController.getReviewsByUserId);
// router.get('/animal/:animalId', reviewController.getReviewsByanimalId);
// router.post('/', reviewController.addReview);
// router.put('/:id', reviewController.updateReview);
// router.delete('/:id', reviewController.deleteReview);

// module.exports = router;
const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// ✅ Specific routes FIRST
router.get('/user/:userId', reviewController.getReviewsByUserId);
router.get('/animal/:animalId', reviewController.getReviewsByAnimalId);

// ✅ General routes
router.get('/', reviewController.getAllReviews);
router.get('/:id', reviewController.getReviewById);

router.post('/', reviewController.addReview);
router.put('/:id', reviewController.updateReview);
router.delete('/:id', reviewController.deleteReview);

module.exports = router;