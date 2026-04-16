import mongoose from 'mongoose';

const marketPriceSchema = new mongoose.Schema({
  cropType: {
    type: String,
    required: [true, 'Crop type is required'],
    trim: true,
    enum: [
      'Tomato', 'Onion', 'Potato', 'Brinjal', 'Cabbage',
      'Cauliflower', 'Carrot', 'Spinach', 'Okra', 'Bitter Gourd',
      'Green Chilli', 'Garlic', 'Ginger', 'Peas', 'Beans',
      'Cucumber', 'Pumpkin', 'Radish', 'Beetroot', 'Corn',
      'Wheat', 'Rice', 'Mustard'
    ]
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  minPrice: {
    type: Number
  },
  maxPrice: {
    type: Number
  },
  unit: {
    type: String,
    enum: ['per_kg', 'per_quintal', 'per_tonne'],
    default: 'per_kg'
  },
  state: {
    type: String,
    required: [true, 'State is required'],
    trim: true
  },
  market: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
    default: Date.now
  },
  change: {
    type: Number,
    default: 0 // Percentage change from previous day
  },
  source: {
    type: String,
    enum: ['manual', 'api', 'user_reported'],
    default: 'manual'
  }
}, {
  timestamps: true
});

// Compound index for unique price entries per crop per state per date
marketPriceSchema.index({ cropType: 1, state: 1, date: 1 }, { unique: true });
marketPriceSchema.index({ cropType: 1 });
marketPriceSchema.index({ date: -1 });
marketPriceSchema.index({ state: 1 });

// Static method to get latest prices for all crops
marketPriceSchema.statics.getLatestPrices = async function(state = null) {
  const matchStage = state ? { state } : {};

  return this.aggregate([
    { $match: matchStage },
    { $sort: { date: -1 } },
    {
      $group: {
        _id: '$cropType',
        latestPrice: { $first: '$price' },
        minPrice: { $first: '$minPrice' },
        maxPrice: { $first: '$maxPrice' },
        unit: { $first: '$unit' },
        change: { $first: '$change' },
        date: { $first: '$date' },
        state: { $first: '$state' }
      }
    },
    {
      $project: {
        cropType: '$_id',
        price: '$latestPrice',
        minPrice: 1,
        maxPrice: 1,
        unit: 1,
        change: 1,
        date: 1,
        state: 1,
        _id: 0
      }
    },
    { $sort: { cropType: 1 } }
  ]);
};

// Static method to get price history for a crop
marketPriceSchema.statics.getPriceHistory = async function(cropType, days = 30, state = null) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const matchStage = {
    cropType,
    date: { $gte: startDate }
  };

  if (state) {
    matchStage.state = state;
  }

  return this.find(matchStage)
    .sort({ date: 1 })
    .select('price minPrice maxPrice date change state -_id');
};

const MarketPrice = mongoose.model('MarketPrice', marketPriceSchema);

export default MarketPrice;
