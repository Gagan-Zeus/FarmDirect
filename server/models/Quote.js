import mongoose from 'mongoose';

const quoteSchema = new mongoose.Schema({
  dealerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Dealer ID is required']
  },
  cropId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Crop',
    required: [true, 'Crop ID is required']
  },
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Farmer ID is required']
  },
  offeredPrice: {
    type: Number,
    required: [true, 'Offered price is required'],
    min: [0, 'Price cannot be negative']
  },
  priceUnit: {
    type: String,
    enum: ['per_kg', 'per_quintal', 'per_tonne'],
    required: [true, 'Price unit is required']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative']
  },
  message: {
    type: String,
    trim: true,
    maxLength: [500, 'Message cannot exceed 500 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'expired', 'withdrawn'],
    default: 'pending'
  },
  expiresAt: {
    type: Date,
    default: function() {
      // Quote expires in 24 hours
      return new Date(Date.now() + 24 * 60 * 60 * 1000);
    }
  },
  respondedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes
quoteSchema.index({ dealerId: 1 });
quoteSchema.index({ cropId: 1 });
quoteSchema.index({ farmerId: 1 });
quoteSchema.index({ status: 1 });
quoteSchema.index({ createdAt: -1 });

// Virtual for dealer details
quoteSchema.virtual('dealer', {
  ref: 'User',
  localField: 'dealerId',
  foreignField: '_id',
  justOne: true
});

// Virtual for crop details
quoteSchema.virtual('crop', {
  ref: 'Crop',
  localField: 'cropId',
  foreignField: '_id',
  justOne: true
});

quoteSchema.set('toJSON', { virtuals: true });
quoteSchema.set('toObject', { virtuals: true });

const Quote = mongoose.model('Quote', quoteSchema);

export default Quote;
