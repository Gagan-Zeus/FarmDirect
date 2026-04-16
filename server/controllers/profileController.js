import { User, Crop, Review } from '../models/index.js';

// Get user profile
export const getProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id)
      .select('-passwordHash -emailVerificationToken -emailVerificationExpires -resetPasswordToken -resetPasswordExpires');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Get additional stats based on role
    let stats = {};

    if (user.role === 'farmer') {
      const [activeListings, totalListings, completedDeals] = await Promise.all([
        Crop.countDocuments({ farmerId: id, status: 'active' }),
        Crop.countDocuments({ farmerId: id }),
        Crop.countDocuments({ farmerId: id, status: 'sold' })
      ]);

      stats = {
        activeListings,
        totalListings,
        completedDeals
      };
    }

    res.json({
      success: true,
      data: {
        ...user.toObject(),
        stats
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile',
      error: error.message
    });
  }
};

// Update own profile
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user._id;

    const allowedUpdates = [
      'name', 'phone', 'location', 'businessType', 'hasTransport'
    ];

    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Handle profile photo
    if (req.file) {
      updates.profilePhoto = `/uploads/${req.file.filename}`;
    }

    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    ).select('-passwordHash -emailVerificationToken -emailVerificationExpires -resetPasswordToken -resetPasswordExpires');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message
    });
  }
};

// Submit verification (PAN/GST)
export const submitVerification = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = req.user;

    const { panNumber, gstNumber } = req.body;

    const updates = {};

    if (user.role === 'farmer' && panNumber) {
      updates.panNumber = panNumber;
      // For MVP, auto-verify
      updates.isVerified = true;
    }

    if (user.role === 'dealer' && gstNumber) {
      updates.gstNumber = gstNumber;
      // For MVP, auto-verify
      updates.isVerified = true;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide verification details'
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    ).select('-passwordHash');

    res.json({
      success: true,
      message: 'Verification submitted successfully',
      data: updatedUser
    });
  } catch (error) {
    console.error('Submit verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit verification',
      error: error.message
    });
  }
};

// Get farmers for map
export const getFarmersForMap = async (req, res) => {
  try {
    const { state, cropType } = req.query;

    // Build filter for crops
    const cropFilter = { status: 'active' };
    if (cropType) {
      cropFilter.cropType = cropType;
    }

    // Get crops with farmer locations
    const crops = await Crop.find(cropFilter)
      .populate('farmerId', 'name rating isVerified location profilePhoto')
      .select('cropType quantity expectedPrice priceUnit location photos');

    // Group by farmer
    const farmersMap = new Map();

    crops.forEach(crop => {
      if (!crop.farmerId || !crop.location?.lat || !crop.location?.lng) return;

      const farmerId = crop.farmerId._id.toString();

      if (!farmersMap.has(farmerId)) {
        farmersMap.set(farmerId, {
          farmer: {
            _id: crop.farmerId._id,
            name: crop.farmerId.name,
            rating: crop.farmerId.rating,
            isVerified: crop.farmerId.isVerified,
            profilePhoto: crop.farmerId.profilePhoto,
            location: crop.farmerId.location
          },
          crops: []
        });
      }

      farmersMap.get(farmerId).crops.push({
        _id: crop._id,
        cropType: crop.cropType,
        quantity: crop.quantity,
        expectedPrice: crop.expectedPrice,
        priceUnit: crop.priceUnit,
        location: crop.location,
        photo: crop.photos?.[0]
      });
    });

    const farmers = Array.from(farmersMap.values());

    // Filter by state if provided
    const filteredFarmers = state
      ? farmers.filter(f => f.farmer.location?.state === state)
      : farmers;

    res.json({
      success: true,
      data: filteredFarmers
    });
  } catch (error) {
    console.error('Get farmers for map error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch farmers',
      error: error.message
    });
  }
};

// Get dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = req.user;

    let stats = {};

    if (user.role === 'farmer') {
      const [
        activeListings,
        pendingQuotes,
        totalSales,
        profileViews,
        recentListings
      ] = await Promise.all([
        Crop.countDocuments({ farmerId: userId, status: 'active' }),
        Quote.countDocuments({ farmerId: userId, status: 'pending' }),
        Crop.countDocuments({ farmerId: userId, status: 'sold' }),
        Crop.aggregate([
          { $match: { farmerId: userId } },
          { $group: { _id: null, totalViews: { $sum: '$views' } } }
        ]),
        Crop.find({ farmerId: userId })
          .sort({ createdAt: -1 })
          .limit(5)
          .select('cropType quantity expectedPrice status photos createdAt')
      ]);

      stats = {
        activeListings,
        pendingQuotes,
        totalSales,
        profileViews: profileViews[0]?.totalViews || 0,
        recentListings
      };
    } else if (user.role === 'dealer') {
      const [
        activeQuotes,
        acceptedQuotes,
        recentQuotes
      ] = await Promise.all([
        Quote.countDocuments({ dealerId: userId, status: 'pending' }),
        Quote.countDocuments({ dealerId: userId, status: 'accepted' }),
        Quote.find({ dealerId: userId })
          .populate('cropId', 'cropType photos expectedPrice')
          .populate('farmerId', 'name location')
          .sort({ createdAt: -1 })
          .limit(5)
      ]);

      stats = {
        activeQuotes,
        acceptedQuotes,
        recentQuotes
      };
    }

    res.json({
      success: true,
      data: {
        user: {
          name: user.name,
          role: user.role,
          rating: user.rating,
          totalReviews: user.totalReviews,
          totalDeals: user.totalDeals,
          isVerified: user.isVerified
        },
        stats
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard stats',
      error: error.message
    });
  }
};
