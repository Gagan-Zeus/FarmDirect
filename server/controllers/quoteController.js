import { Quote, Crop, Conversation } from '../models/index.js';

// Create a quote (dealer only)
export const createQuote = async (req, res) => {
  try {
    const dealerId = req.user._id;
    const { cropId, offeredPrice, priceUnit, quantity, message } = req.body;

    // Get crop details
    const crop = await Crop.findById(cropId);

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    if (crop.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'This crop is no longer available'
      });
    }

    // Check if dealer already has a pending quote for this crop
    const existingQuote = await Quote.findOne({
      dealerId,
      cropId,
      status: 'pending'
    });

    if (existingQuote) {
      return res.status(400).json({
        success: false,
        message: 'You already have a pending quote for this crop'
      });
    }

    const quote = await Quote.create({
      dealerId,
      cropId,
      farmerId: crop.farmerId,
      offeredPrice,
      priceUnit: priceUnit || crop.priceUnit,
      quantity: quantity || crop.quantity,
      message
    });

    const populatedQuote = await Quote.findById(quote._id)
      .populate('dealerId', 'name rating isVerified businessType profilePhoto')
      .populate('cropId', 'cropType quantity expectedPrice photos');

    res.status(201).json({
      success: true,
      message: 'Quote submitted successfully',
      data: populatedQuote
    });
  } catch (error) {
    console.error('Create quote error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create quote',
      error: error.message
    });
  }
};

// Get quotes for a crop (farmer only)
export const getQuotesForCrop = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const { cropId } = req.params;

    // Verify ownership
    const crop = await Crop.findById(cropId);

    if (!crop) {
      return res.status(404).json({
        success: false,
        message: 'Crop not found'
      });
    }

    if (crop.farmerId.toString() !== farmerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view quotes for this crop'
      });
    }

    const quotes = await Quote.find({ cropId })
      .populate('dealerId', 'name email phone rating totalReviews isVerified businessType hasTransport profilePhoto location')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: quotes
    });
  } catch (error) {
    console.error('Get quotes for crop error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quotes',
      error: error.message
    });
  }
};

// Get my quotes (dealer)
export const getMyQuotes = async (req, res) => {
  try {
    const dealerId = req.user._id;
    const { status, page = 1, limit = 10 } = req.query;

    const filter = { dealerId };
    if (status) {
      filter.status = status;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [quotes, total] = await Promise.all([
      Quote.find(filter)
        .populate('cropId', 'cropType quantity unit expectedPrice priceUnit photos status')
        .populate('farmerId', 'name rating isVerified profilePhoto location')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Quote.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: quotes,
      pagination: {
        current: Number(page),
        pages: Math.ceil(total / Number(limit)),
        total,
        limit: Number(limit)
      }
    });
  } catch (error) {
    console.error('Get my quotes error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch quotes',
      error: error.message
    });
  }
};

// Accept quote (farmer only)
export const acceptQuote = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const { id } = req.params;

    const quote = await Quote.findById(id)
      .populate('cropId');

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    if (quote.farmerId.toString() !== farmerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to accept this quote'
      });
    }

    if (quote.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Quote is already ${quote.status}`
      });
    }

    // Update quote status
    quote.status = 'accepted';
    quote.respondedAt = new Date();
    await quote.save();

    // Update crop status to pending/sold
    await Crop.findByIdAndUpdate(quote.cropId._id, { status: 'pending' });

    // Reject all other pending quotes for this crop
    await Quote.updateMany(
      {
        cropId: quote.cropId._id,
        _id: { $ne: id },
        status: 'pending'
      },
      {
        status: 'rejected',
        respondedAt: new Date()
      }
    );

    // Create or get conversation
    let conversation = await Conversation.findOne({
      participants: { $all: [farmerId, quote.dealerId] },
      cropId: quote.cropId._id
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [farmerId, quote.dealerId],
        cropId: quote.cropId._id
      });
    }

    const populatedQuote = await Quote.findById(id)
      .populate('dealerId', 'name rating isVerified businessType profilePhoto')
      .populate('cropId', 'cropType quantity expectedPrice photos');

    res.json({
      success: true,
      message: 'Quote accepted successfully',
      data: populatedQuote,
      conversationId: conversation._id
    });
  } catch (error) {
    console.error('Accept quote error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to accept quote',
      error: error.message
    });
  }
};

// Reject quote (farmer only)
export const rejectQuote = async (req, res) => {
  try {
    const farmerId = req.user._id;
    const { id } = req.params;

    const quote = await Quote.findById(id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    if (quote.farmerId.toString() !== farmerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to reject this quote'
      });
    }

    if (quote.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Quote is already ${quote.status}`
      });
    }

    quote.status = 'rejected';
    quote.respondedAt = new Date();
    await quote.save();

    res.json({
      success: true,
      message: 'Quote rejected',
      data: quote
    });
  } catch (error) {
    console.error('Reject quote error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to reject quote',
      error: error.message
    });
  }
};

// Withdraw quote (dealer only)
export const withdrawQuote = async (req, res) => {
  try {
    const dealerId = req.user._id;
    const { id } = req.params;

    const quote = await Quote.findById(id);

    if (!quote) {
      return res.status(404).json({
        success: false,
        message: 'Quote not found'
      });
    }

    if (quote.dealerId.toString() !== dealerId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to withdraw this quote'
      });
    }

    if (quote.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: `Cannot withdraw ${quote.status} quote`
      });
    }

    quote.status = 'withdrawn';
    await quote.save();

    res.json({
      success: true,
      message: 'Quote withdrawn',
      data: quote
    });
  } catch (error) {
    console.error('Withdraw quote error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to withdraw quote',
      error: error.message
    });
  }
};
