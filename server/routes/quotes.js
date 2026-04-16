import express from 'express';
import { body } from 'express-validator';
import {
  createQuote,
  getQuotesForCrop,
  getMyQuotes,
  acceptQuote,
  rejectQuote,
  withdrawQuote
} from '../controllers/quoteController.js';
import { verifyToken, requireFarmer, requireDealer } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const quoteValidation = [
  body('cropId').notEmpty().withMessage('Crop ID is required'),
  body('offeredPrice').isNumeric().withMessage('Offered price must be a number'),
  body('priceUnit').optional().isIn(['per_kg', 'per_quintal', 'per_tonne']).withMessage('Invalid price unit')
];

// Dealer routes
router.post('/', verifyToken, requireDealer, quoteValidation, createQuote);
router.get('/dealer/my-quotes', verifyToken, requireDealer, getMyQuotes);
router.put('/:id/withdraw', verifyToken, requireDealer, withdrawQuote);

// Farmer routes
router.get('/crop/:cropId', verifyToken, requireFarmer, getQuotesForCrop);
router.put('/:id/accept', verifyToken, requireFarmer, acceptQuote);
router.put('/:id/reject', verifyToken, requireFarmer, rejectQuote);

export default router;
