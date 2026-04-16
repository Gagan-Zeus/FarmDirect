import { Review, User, Quote } from '../models/index.js';

// Create a review
export const createReview = async (req, res) => {
  try {
    const reviewerId = req.user._id;
    const { revieweeId, cropId, quoteId, rating, comment, aspects } = req.body;

    // Verify the deal exists and is completed
    if (quoteId) {
      const quote = await Quote.findById(quoteId);

      if (!quote || quote.status !== 'accepted') {
        return res.status(400).json({
          success: false,
          message: 'Can only review completed deals'
        });
      }

      // Verify reviewer was part of the deal
      const isParticipant =
        quote.dealerId.toString() === reviewerId.toString() ||
        quote.farmerId.toString() === reviewerId.toString();

      if (!isParticipant) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to review this deal'
        });
      }
    }

    // Check if review already exists
    const existingReview = await Review.findOne({
      reviewerId,
      cropId
    });

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this deal'
      });
    }

    const review = await Review.create({
      reviewerId,
      revieweeId,
      cropId,
      quoteId,
      rating,
      comment,
      aspects
    });

    const populatedReview = await Review.findById(review._id)
      .populate('reviewerId', 'name profilePhoto role')
      .populate('revieweeId', 'name profilePhoto role');

    res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: populatedReview
    });
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create review',
      error: error.message
    });
  }
};

// Get reviews for a user
export const getUserReviews = async (req, res) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const skip = (Number(page) - 1) * Number(limit);

    const [reviews, total, stats] = await Promise.all([
      Review.find({ revieweeId: userId })
        .populate('reviewerId', 'name profilePhoto role')
        .populate('cropId', 'cropType')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Review.countDocuments({ revieweeId: userId }),
      Review.aggregate([
        { $match: { revieweeId: new mongoose.Types.ObjectId(userId) } },
        {
          $group: {
            _id: null,
            avgRating: { $avg: '$rating' },
            avgQuality: { $avg: '$aspects.quality' },
            avgCommunication: { $avg: '$aspects.communication' },
            avgReliability: { $avg: '$aspects.reliability' },
            ratingDistribution: {
              $push: '$rating'
            }
          }
        }
      ])
    ]);

    // Calculate rating distribution
    let distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    if (stats.length > 0 && stats[0].ratingDistribution) {
      stats[0].ratingDistribution.forEach(r => {
        distribution[r] = (distribution[r] || 0) + 1;
      });
    }

    res.json({
      success: true,
      data: reviews,
      stats: stats.length > 0 ? {
        avgRating: Math.round((stats[0].avgRating || 0) * 10) / 10,
        avgQuality: Math.round((stats[0].avgQuality || 0) * 10) / 10,
        avgCommunication: Math.round((stats[0].avgCommunication || 0) * 10) / 10,
        avgReliability: Math.round((stats[0].avgReliability || 0) * 10) / 10,
        distribution
      } : null,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get user reviews error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews',
      error: error.message
    });
  }
};

import mongoose from 'mongoose';
