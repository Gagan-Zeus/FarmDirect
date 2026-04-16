import express from 'express';
import { body } from 'express-validator';
import { createReview, getUserReviews } from '../controllers/reviewController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const reviewValidation = [
  body('revieweeId').notEmpty().withMessage('Reviewee ID is required'),
  body('cropId').notEmpty().withMessage('Crop ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5')
];

// Routes
router.post('/', verifyToken, reviewValidation, createReview);
router.get('/user/:userId', getUserReviews);

export default router;
