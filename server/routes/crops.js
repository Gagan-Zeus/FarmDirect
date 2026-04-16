import express from 'express';
import { body } from 'express-validator';
import {
  getCrops,
  getCrop,
  createCrop,
  updateCrop,
  deleteCrop,
  getMyListings
} from '../controllers/cropController.js';
import { verifyToken, requireFarmer, optionalAuth } from '../middleware/auth.js';
import { uploadMultiple, handleUploadError } from '../middleware/upload.js';

const router = express.Router();

// Validation rules
const cropValidation = [
  body('cropType').notEmpty().withMessage('Crop type is required'),
  body('quantity').isNumeric().withMessage('Quantity must be a number'),
  body('unit').isIn(['kg', 'quintal', 'tonne']).withMessage('Invalid unit'),
  body('harvestDate').isISO8601().withMessage('Invalid harvest date'),
  body('expectedPrice').isNumeric().withMessage('Expected price must be a number'),
  body('priceUnit').isIn(['per_kg', 'per_quintal', 'per_tonne']).withMessage('Invalid price unit'),
  body('location.state').notEmpty().withMessage('State is required')
];

// Public routes
router.get('/', optionalAuth, getCrops);
router.get('/:id', optionalAuth, getCrop);

// Protected routes (farmer only)
router.post(
  '/',
  verifyToken,
  requireFarmer,
  uploadMultiple('photos', 5),
  handleUploadError,
  cropValidation,
  createCrop
);

router.put(
  '/:id',
  verifyToken,
  requireFarmer,
  uploadMultiple('photos', 5),
  handleUploadError,
  updateCrop
);

router.delete('/:id', verifyToken, requireFarmer, deleteCrop);

router.get('/farmer/my-listings', verifyToken, requireFarmer, getMyListings);

export default router;
