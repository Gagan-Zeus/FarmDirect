import { Crop, User } from '../models/index.js';

// Get all crops with filters
export const getCrops = async (req, res) => {
  try {
    const {
      cropType,
      state,
      district,
      minQty,
      maxQty,
      minPrice,
      maxPrice,
      harvestBefore,
      harvestAfter,
      status = 'active',
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 12
    } = req.query;

    // Build filter query
    const filter = { status };

    if (cropType) {
      filter.cropType = cropType;
    }

    if (state) {
      filter['location.state'] = state;
    }

    if (district) {
      filter['location.district'] = district;
    }

    if (minQty || maxQty) {
      filter.quantity = {};
      if (minQty) filter.quantity.$gte = Number(minQty);
      if (maxQty) filter.quantity.$lte = Number(maxQty);
    }

    if (minPrice || maxPrice) {
      filter.expectedPrice = {};
      if (minPrice) filter.expectedPrice.$gte = Number(minPrice);
      if (maxPrice) filter.expectedPrice.$lte = Number(maxPrice);
    }

    if (harvestBefore) {
      filter.harvestDate = { ...filter.harvestDate, $lte: new Date(harvestBefore) };
    }

    if (harvestAfter) {
      filter.harvestDate = { ...filter.harvestDate, $gte: new Date(harvestAfter) };
    }

    // Calculate pagination
    const skip = (Number(page) - 1) * Number(limit);

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Execute query
    const [crops, total] = await Promise.all([
      Crop.find(filter)
        .populate('farmerId', 'name rating totalReviews isVerified profilePhoto location')
        .sort(sort)
        .skip(skip)
        .limit(Number(limit)),
      Crop.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: crops,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get crops error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch crops',
      error: error.message
    });
  }
};

// Get single crop
export const getCrop = async (req, res) => {
  try {
    const { id } = req.params;

    const crop = await Crop.findById(id)
      .populate('farmerId', 'name email phone rating totalReviews totalDeals isVerified profilePhoto location createdAt');

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    // Increment view count
    crop.views += 1;
    await crop.save();

    res.json({
      success: true,
      data: crop
    });
  } catch (error) {
    console.error('Get crop error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch crop',
      error: error.message
    });
  }
};

// Create crop (farmer only)
export const createCrop = async (req, res) => {
  try {
    const farmerId = req.user._id;

    const {
      cropType,
      variety,
      quantity,
      unit,
      harvestDate,
      location,
      expectedPrice,
      priceUnit,
      qualityNotes,
      qualityGrade,
      isOrganic
    } = req.body;

    // Handle uploaded photos
    const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const crop = await Crop.create({
      farmerId,
      cropType,
      variety,
      quantity,
      unit,
      harvestDate,
      location,
      expectedPrice,
      priceUnit,
      photos,
      qualityNotes,
      qualityGrade,
      isOrganic
    });

    const populatedCrop = await Crop.findById(crop._id)
      .populate('farmerId', 'name rating isVerified profilePhoto');

    res.status(201).json({
      success: true,
      message: 'Crop listing created successfully',
      data: populatedCrop
    });
  } catch (error) {
    console.error('Create crop error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create crop listing',
      error: error.message
    });
  }
};

// Update crop (owner only)
export const updateCrop = async (req, res) => {
  try {
    const { id } = req.params;
    const farmerId = req.user._id;

    const crop = await Crop.findById(id);

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    // Check ownership
    if (crop.farmerId.toString() !== farmerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this listing'
      });
    }

    const allowedUpdates = [
      'cropType', 'variety', 'quantity', 'unit', 'harvestDate',
      'location', 'expectedPrice', 'priceUnit', 'qualityNotes',
      'qualityGrade', 'isOrganic', 'status'
    ];

    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    // Handle new photos
    if (req.files && req.files.length > 0) {
      const newPhotos = req.files.map(file => `/uploads/${file.filename}`);
      updates.photos = [...(crop.photos || []), ...newPhotos].slice(0, 5);
    }

    const updatedCrop = await Crop.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    ).populate('farmerId', 'name rating isVerified profilePhoto');

    res.json({
      success: true,
      message: 'Crop listing updated successfully',
      data: updatedCrop
    });
  } catch (error) {
    console.error('Update crop error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update crop listing',
      error: error.message
    });
  }
};

// Delete crop (owner only)
export const deleteCrop = async (req, res) => {
  try {
    const { id } = req.params;
    const farmerId = req.user._id;

    const crop = await Crop.findById(id);

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    // Check ownership
    if (crop.farmerId.toString() !== farmerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this listing'
      });
    }

    await Crop.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Crop listing deleted successfully'
    });
  } catch (error) {
    console.error('Delete crop error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete crop listing',
      error: error.message
    });
  }
};

// Get my listings (farmer)
export const getMyListings = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { farmerId };
    if (status) {
      filter.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [crops, total] = await Promise.all([
      Crop.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Crop.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: crops,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get my listings error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch listings',
      error: error.message
    });
  }
};
