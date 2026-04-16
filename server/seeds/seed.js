import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'

dotenv.config()

// Import models
import User from '../models/User.js'
import Crop from '../models/Crop.js'
import Quote from '../models/Quote.js'
import Review from '../models/Review.js'
import MarketPrice from '../models/MarketPrice.js'
import Conversation from '../models/Conversation.js'
import Message from '../models/Message.js'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmdirect'

// Sample data
const farmerNames = [
  { name: 'Ramesh Kumar', state: 'Maharashtra', district: 'Nashik' },
  { name: 'Sunita Devi', state: 'Madhya Pradesh', district: 'Indore' },
  { name: 'Arun Patel', state: 'Gujarat', district: 'Surat' },
  { name: 'Vikram Singh', state: 'Madhya Pradesh', district: 'Sehore' },
  { name: 'Harpal Singh', state: 'Haryana', district: 'Karnal' },
  { name: 'Lata Mangesh', state: 'Himachal Pradesh', district: 'Shimla' },
  { name: 'Ravi Sharma', state: 'Karnataka', district: 'Bangalore Rural' },
  { name: 'Anita Kumari', state: 'Rajasthan', district: 'Jaipur' },
  { name: 'Mohan Das', state: 'Punjab', district: 'Amritsar' },
  { name: 'Geeta Rani', state: 'Uttar Pradesh', district: 'Lucknow' }
]

const dealerNames = [
  { name: 'Amit Traders', state: 'Delhi', district: 'Central Delhi', businessType: 'local_dealer' },
  { name: 'Reliance Fresh Bulk', state: 'Maharashtra', district: 'Mumbai', businessType: 'company_supplier' },
  { name: 'Sai Trading Co.', state: 'Madhya Pradesh', district: 'Indore', businessType: 'local_dealer' },
  { name: 'Krishna Vegetables', state: 'Karnataka', district: 'Bangalore', businessType: 'local_dealer' },
  { name: 'Punjab Agro Exports', state: 'Punjab', district: 'Ludhiana', businessType: 'exporter' },
  { name: 'Metro Cash & Carry', state: 'Haryana', district: 'Gurgaon', businessType: 'company_supplier' },
  { name: 'Sharma & Sons', state: 'Rajasthan', district: 'Jaipur', businessType: 'local_dealer' },
  { name: 'South India Trading', state: 'Tamil Nadu', district: 'Chennai', businessType: 'exporter' },
  { name: 'Bengal Fresh Produce', state: 'West Bengal', district: 'Kolkata', businessType: 'local_dealer' },
  { name: 'Gujarat Agro Services', state: 'Gujarat', district: 'Ahmedabad', businessType: 'local_dealer' }
]

const cropTypes = [
  'tomato', 'potato', 'onion', 'wheat', 'rice', 'mustard',
  'garlic', 'ginger', 'turmeric', 'green_chilli', 'cauliflower',
  'cabbage', 'carrot', 'lady_finger', 'brinjal', 'capsicum'
]

const cropNames = {
  tomato: ['Hybrid Red Tomatoes', 'Cherry Tomatoes', 'Desi Tomatoes'],
  potato: ['Jyoti Potatoes', 'Kufri Potatoes', 'Lady Rosetta Potatoes'],
  onion: ['Red Nasik Onion', 'White Onion', 'Pink Onion'],
  wheat: ['Sharbati Wheat', 'Lok-1 Wheat', 'HD-2967 Wheat'],
  rice: ['Basmati Rice', 'Sona Masuri Rice', 'IR-64 Rice'],
  mustard: ['Yellow Mustard', 'Black Mustard'],
  garlic: ['White Desi Garlic', 'Purple Stripe Garlic'],
  ginger: ['Fresh Ginger', 'Dry Ginger'],
  turmeric: ['Lakadong Turmeric', 'Sangli Turmeric'],
  green_chilli: ['Bullet Chilli', 'Bird Eye Chilli'],
  cauliflower: ['Snowball Cauliflower', 'Purple Cauliflower'],
  cabbage: ['Green Cabbage', 'Red Cabbage'],
  carrot: ['Red Carrot', 'Orange Carrot'],
  lady_finger: ['Pusa Sawani', 'Arka Anamika'],
  brinjal: ['Purple Brinjal', 'Green Brinjal'],
  capsicum: ['Green Capsicum', 'Red Capsicum', 'Yellow Capsicum']
}

const cropPrices = {
  tomato: { min: 20, max: 60 },
  potato: { min: 15, max: 35 },
  onion: { min: 20, max: 50 },
  wheat: { min: 2000, max: 3000 },
  rice: { min: 2500, max: 5000 },
  mustard: { min: 4500, max: 6000 },
  garlic: { min: 80, max: 150 },
  ginger: { min: 60, max: 120 },
  turmeric: { min: 70, max: 140 },
  green_chilli: { min: 40, max: 100 },
  cauliflower: { min: 20, max: 50 },
  cabbage: { min: 15, max: 35 },
  carrot: { min: 25, max: 60 },
  lady_finger: { min: 30, max: 70 },
  brinjal: { min: 25, max: 55 },
  capsicum: { min: 40, max: 100 }
}

const generatePhone = () => {
  const prefixes = ['98', '97', '96', '95', '94', '93', '92', '91', '90', '89', '88', '87', '86', '85', '84', '83', '82', '81', '80', '79', '78', '77', '76', '75', '74', '73', '72', '71', '70']
  return prefixes[Math.floor(Math.random() * prefixes.length)] + Math.floor(10000000 + Math.random() * 90000000)
}

const generatePAN = () => {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  let pan = ''
  for (let i = 0; i < 5; i++) pan += letters[Math.floor(Math.random() * 26)]
  for (let i = 0; i < 4; i++) pan += Math.floor(Math.random() * 10)
  pan += letters[Math.floor(Math.random() * 26)]
  return pan
}

const getRandomDate = (daysAgo) => {
  const date = new Date()
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo))
  return date
}

const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    // Clear existing data
    await User.deleteMany({})
    await Crop.deleteMany({})
    await Quote.deleteMany({})
    await Review.deleteMany({})
    await MarketPrice.deleteMany({})
    await Conversation.deleteMany({})
    await Message.deleteMany({})
    console.log('Cleared existing data')

    const hashedPassword = await bcrypt.hash('password123', 12)

    // Create Farmers
    const farmers = []
    for (let i = 0; i < farmerNames.length; i++) {
      const farmer = await User.create({
        name: farmerNames[i].name,
        email: `farmer${i + 1}@farmdirect.com`,
        phone: generatePhone(),
        password: hashedPassword,
        role: 'farmer',
        panNumber: generatePAN(),
        location: {
          state: farmerNames[i].state,
          district: farmerNames[i].district,
          address: `Village ${i + 1}, ${farmerNames[i].district}`
        },
        isVerified: Math.random() > 0.3,
        isEmailVerified: true,
        rating: 4 + Math.random(),
        totalRatings: Math.floor(50 + Math.random() * 150)
      })
      farmers.push(farmer)
    }
    console.log(`Created ${farmers.length} farmers`)

    // Create Dealers
    const dealers = []
    for (let i = 0; i < dealerNames.length; i++) {
      const dealer = await User.create({
        name: dealerNames[i].name,
        email: `dealer${i + 1}@farmdirect.com`,
        phone: generatePhone(),
        password: hashedPassword,
        role: 'dealer',
        businessType: dealerNames[i].businessType,
        gstNumber: `${Math.floor(10 + Math.random() * 90)}AAAAA${Math.floor(1000 + Math.random() * 9000)}A1Z${Math.floor(1 + Math.random() * 9)}`,
        hasTransport: Math.random() > 0.5,
        location: {
          state: dealerNames[i].state,
          district: dealerNames[i].district,
          address: `Market Area, ${dealerNames[i].district}`
        },
        isVerified: Math.random() > 0.2,
        isEmailVerified: true,
        rating: 4 + Math.random(),
        totalRatings: Math.floor(30 + Math.random() * 100)
      })
      dealers.push(dealer)
    }
    console.log(`Created ${dealers.length} dealers`)

    // Create Crops (30 listings)
    const crops = []
    for (let i = 0; i < 30; i++) {
      const farmer = farmers[Math.floor(Math.random() * farmers.length)]
      const cropType = cropTypes[Math.floor(Math.random() * cropTypes.length)]
      const names = cropNames[cropType]
      const priceRange = cropPrices[cropType]
      const unit = ['wheat', 'rice', 'mustard'].includes(cropType) ? 'quintal' : 'kg'

      const crop = await Crop.create({
        farmer: farmer._id,
        cropType,
        name: names[Math.floor(Math.random() * names.length)],
        description: `Fresh ${cropType} from ${farmer.location.district}. High quality, well-maintained crop with proper storage.`,
        quantity: Math.floor(50 + Math.random() * 500),
        unit,
        pricePerUnit: Math.floor(priceRange.min + Math.random() * (priceRange.max - priceRange.min)),
        minOrderQuantity: Math.floor(5 + Math.random() * 20),
        location: farmer.location,
        harvestDate: getRandomDate(30),
        status: Math.random() > 0.2 ? 'active' : 'sold',
        qualityTags: ['A+ Grade', 'Fresh', Math.random() > 0.5 ? 'Organic' : 'Lab Tested'].slice(0, 2 + Math.floor(Math.random() * 2))
      })
      crops.push(crop)
    }
    console.log(`Created ${crops.length} crop listings`)

    // Create Market Prices (30 days history)
    const marketPriceCrops = ['tomato', 'potato', 'onion', 'wheat', 'rice', 'garlic', 'ginger', 'cauliflower', 'cabbage', 'carrot']
    for (const cropType of marketPriceCrops) {
      const priceRange = cropPrices[cropType]
      const basePrice = priceRange.min + (priceRange.max - priceRange.min) / 2

      for (let day = 0; day < 30; day++) {
        const date = new Date()
        date.setDate(date.getDate() - day)
        date.setHours(0, 0, 0, 0)

        const variation = (Math.random() - 0.5) * 0.2 * basePrice
        const price = Math.max(priceRange.min, Math.min(priceRange.max, basePrice + variation))

        await MarketPrice.create({
          cropType,
          price: Math.floor(price),
          unit: ['wheat', 'rice'].includes(cropType) ? 'quintal' : 'kg',
          mandi: ['Azadpur', 'Vashi', 'Indore', 'Nashik'][Math.floor(Math.random() * 4)],
          state: ['Delhi', 'Maharashtra', 'Madhya Pradesh'][Math.floor(Math.random() * 3)],
          date
        })
      }
    }
    console.log('Created 30 days of market price history')

    // Create Reviews (20 reviews)
    for (let i = 0; i < 20; i++) {
      const reviewee = Math.random() > 0.5 ? farmers[Math.floor(Math.random() * farmers.length)] : dealers[Math.floor(Math.random() * dealers.length)]
      const reviewer = reviewee.role === 'farmer' ? dealers[Math.floor(Math.random() * dealers.length)] : farmers[Math.floor(Math.random() * farmers.length)]

      await Review.create({
        reviewer: reviewer._id,
        reviewee: reviewee._id,
        crop: crops[Math.floor(Math.random() * crops.length)]._id,
        rating: Math.floor(3 + Math.random() * 3),
        comment: [
          'Great quality produce. Very satisfied with the transaction.',
          'Professional and reliable. Timely delivery as promised.',
          'Good communication throughout. Would recommend.',
          'Fair pricing and excellent quality.',
          'Smooth transaction. Looking forward to more deals.'
        ][Math.floor(Math.random() * 5)]
      })
    }
    console.log('Created 20 reviews')

    console.log('\n✅ Seed completed successfully!')
    console.log('\nTest Credentials:')
    console.log('Farmers: farmer1@farmdirect.com to farmer10@farmdirect.com')
    console.log('Dealers: dealer1@farmdirect.com to dealer10@farmdirect.com')
    console.log('Password: password123')

    process.exit(0)
  } catch (error) {
    console.error('Seed error:', error)
    process.exit(1)
  }
}

seed()
