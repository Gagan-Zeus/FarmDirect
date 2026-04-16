import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Farmer ID is required']
  },
  cropType: {
    type: String,
    required: [true, 'Crop type is required'],
    trim: true,
    enum: [
      'Tomato', 'Onion', 'Potato', 'Brinjal', 'Cabbage',
      'Cauliflower', 'Carrot', 'Spinach', 'Okra', 'Bitter Gourd',
      'Green Chilli', 'Garlic', 'Ginger', 'Peas', 'Beans',
      'Cucumber', 'Pumpkin', 'Radish', 'Beetroot', 'Corn',
      'Wheat', 'Rice', 'Mustard', 'Other'
    ]
  },
  variety: {
    type: String,
    trim: true
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative']
  },
  unit: {
    type: String,
    enum: ['kg', 'quintal', 'tonne'],
    required: [true, 'Unit is required'],
    default: 'kg'
  },
  harvestDate: {
    type: Date,
    required: [true, 'Harvest date is required']
  },
  location: {
    address: { type: String, trim: true },
    state: { type: String, trim: true, required: true },
    district: { type: String, trim: true },
    lat: { type: Number },
    lng: { type: Number }
  },
  expectedPrice: {
    type: Number,
    required: [true, 'Expected price is required'],
    min: [0, 'Price cannot be negative']
  },
  priceUnit: {
    type: String,
    enum: ['per_kg', 'per_quintal', 'per_tonne'],
    required: [true, 'Price unit is required'],
    default: 'per_kg'
  },
  photos: {
    type: [String],
    validate: {
      validator: function(v) {
        return v.length <= 5;
      },
      message: 'Maximum 5 photos allowed'
    }
  },
  qualityNotes: {
    type: String,
    trim: true,
    maxLength: [1000, 'Quality notes cannot exceed 1000 characters']
  },
  qualityGrade: {
    type: String,
    enum: ['A+', 'A', 'B', 'C', null],
    default: null
  },
  isOrganic: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['active', 'sold', 'pending'],
    default: 'active'
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Indexes for faster queries
cropSchema.index({ status: 1, cropType: 1 });
cropSchema.index({ farmerId: 1 });
cropSchema.index({ 'location.state': 1 });
cropSchema.index({ harvestDate: 1 });
cropSchema.index({ expectedPrice: 1 });
cropSchema.index({ createdAt: -1 });

// Virtual for farmer details
cropSchema.virtual('farmer', {
  ref: 'User',
  localField: 'farmerId',
  foreignField: '_id',
  justOne: true
});

cropSchema.set('toJSON', { virtuals: true });
cropSchema.set('toObject', { virtuals: true });

const Crop = mongoose.model('Crop', cropSchema);

export default Crop;
