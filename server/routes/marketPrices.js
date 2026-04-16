import express from 'express';
import {
  getLatestPrices,
  getPriceHistory,
  getTrendingCrops,
  addMarketPrice
} from '../controllers/marketPriceController.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getLatestPrices);
router.get('/trending', getTrendingCrops);
router.get('/:cropType', getPriceHistory);

// Protected route (for admin/manual entry)
router.post('/', verifyToken, addMarketPrice);

export default router;
