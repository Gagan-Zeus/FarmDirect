import express from 'express';
import {
  getProfile,
  updateProfile,
  submitVerification,
  getFarmersForMap,
  getDashboardStats
} from '../controllers/profileController.js';
import { verifyToken } from '../middleware/auth.js';
import { uploadSingle, handleUploadError } from '../middleware/upload.js';

const router = express.Router();

// Public routes
router.get('/farmers/map', getFarmersForMap);
router.get('/:id', getProfile);

// Protected routes
router.put(
  '/update',
  verifyToken,
  uploadSingle('profilePhoto'),
  handleUploadError,
  updateProfile
);
router.put('/verify', verifyToken, submitVerification);
router.get('/dashboard/stats', verifyToken, getDashboardStats);

export default router;
