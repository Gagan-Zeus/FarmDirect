import { MarketPrice } from '../models/index.js';

// Get latest prices for all crops
export const getLatestPrices = async (req, res) => {
  try {
    const { state } = req.query;

    const prices = await MarketPrice.getLatestPrices(state);

    res.json({
      success: true,
      data: prices
    });
  } catch (error) {
    console.error('Get latest prices error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch market prices',
      error: error.message
    });
  }
};

// Get price history for a crop
export const getPriceHistory = async (req, res) => {
  try {
    const { cropType } = req.params;
    const { days = 30, state } = req.query;

    const history = await MarketPrice.getPriceHistory(
      cropType,
      Number(days),
      state
    );

    res.json({
      success: true,
      data: history
    });
  } catch (error) {
    console.error('Get price history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch price history',
      error: error.message
    });
  }
};

// Get trending crops (highest price changes)
export const getTrendingCrops = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const trending = await MarketPrice.aggregate([
      {
        $match: {
          date: { $gte: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000) }
        }
      },
      {
        $group: {
          _id: '$cropType',
          latestPrice: { $last: '$price' },
          oldestPrice: { $first: '$price' },
          latestDate: { $last: '$date' },
          avgChange: { $avg: '$change' }
        }
      },
      {
        $addFields: {
          weeklyChange: {
            $multiply: [
              { $divide: [{ $subtract: ['$latestPrice', '$oldestPrice'] }, '$oldestPrice'] },
              100
            ]
          }
        }
      },
      {
        $sort: { weeklyChange: -1 }
      },
      {
        $limit: 10
      }
    ]);

    res.json({
      success: true,
      data: trending
    });
  } catch (error) {
    console.error('Get trending crops error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch trending crops',
      error: error.message
    });
  }
};

// Add market price (admin/manual entry)
export const addMarketPrice = async (req, res) => {
  try {
    const { cropType, price, minPrice, maxPrice, unit, state, market, date } = req.body;

    // Calculate change from previous day
    const previousPrice = await MarketPrice.findOne({
      cropType,
      state,
      date: { $lt: new Date(date || Date.now()) }
    }).sort({ date: -1 });

    let change = 0;
    if (previousPrice) {
      change = ((price - previousPrice.price) / previousPrice.price) * 100;
    }

    const marketPrice = await MarketPrice.create({
      cropType,
      price,
      minPrice,
      maxPrice,
      unit: unit || 'per_kg',
      state,
      market,
      date: date || new Date(),
      change: Math.round(change * 100) / 100,
      source: 'manual'
    });

    res.status(201).json({
      success: true,
      data: marketPrice
    });
  } catch (error) {
    console.error('Add market price error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add market price',
      error: error.message
    });
  }
};
