import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

// Mock crop data
const MOCK_CROP = {
  id: 1,
  name: 'Premium Hybrid Red Tomatoes',
  description: 'Fresh, vine-ripened hybrid tomatoes grown using organic methods. Rich in flavor with firm texture, ideal for restaurants and retail. Moisture content: 94%. Available for immediate dispatch.',
  price: 2400,
  unit: 'quintal',
  quantity: 45,
  minOrder: 5,
  location: 'Nashik, Maharashtra',
  harvestDate: '2024-10-20',
  tags: ['A+ Grade', 'Organic', 'Lab Tested'],
  images: [
    'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1558818498-28c1e002674f?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=800&auto=format&fit=crop&q=80'
  ],
  farmer: {
    id: 1,
    name: 'Ramesh Kumar',
    location: 'Nashik, Maharashtra',
    rating: 4.8,
    reviews: 124,
    memberSince: 2019,
    isVerified: true,
    image: null,
    successfulDeals: 89
  }
}

export default function CropDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [selectedImage, setSelectedImage] = useState(0)
  const [showQuoteModal, setShowQuoteModal] = useState(false)
  const [quotePrice, setQuotePrice] = useState('')
  const [quoteQuantity, setQuoteQuantity] = useState('')
  const [quoteMessage, setQuoteMessage] = useState('')
  const [isSaved, setIsSaved] = useState(false)

  const crop = MOCK_CROP // In real app, fetch by id

  const handleSubmitQuote = () => {
    if (!quotePrice || !quoteQuantity) {
      toast.error('Please fill in price and quantity')
      return
    }
    toast.success('Quote submitted successfully!')
    setShowQuoteModal(false)
    navigate('/dealer/chat')
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={`material-symbols-outlined text-sm ${i < Math.floor(rating) ? 'text-tertiary icon-filled' : 'text-stone-300'}`}
      >
        star
      </span>
    ))
  }

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="dealer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        {/* Back Navigation */}
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md px-6 py-3 border-b border-outline-variant/10">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="font-medium">Back to Marketplace</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`p-2 rounded-full transition-colors ${isSaved ? 'bg-tertiary/10 text-tertiary' : 'bg-surface-container-high text-outline'}`}
              >
                <span className={`material-symbols-outlined ${isSaved ? 'icon-filled' : ''}`}>bookmark</span>
              </button>
              <button className="p-2 rounded-full bg-surface-container-high text-outline hover:text-on-surface transition-colors">
                <span className="material-symbols-outlined">share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-container">
                <img
                  src={crop.images[selectedImage]}
                  alt={crop.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-3">
                {crop.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden ${selectedImage === i ? 'ring-2 ring-primary' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Crop Details */}
            <div className="space-y-6">
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {crop.farmer.isVerified && (
                  <span className="bg-tertiary text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm icon-filled">verified</span> VERIFIED FARMER
                  </span>
                )}
                {crop.tags.map((tag) => (
                  <span key={tag} className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title & Price */}
              <div>
                <h1 className="font-headline text-3xl font-black text-on-surface mb-2">{crop.name}</h1>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-primary">₹{crop.price.toLocaleString('en-IN')}</span>
                  <span className="text-lg text-outline font-medium">per {crop.unit}</span>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 p-4 bg-surface-container-low rounded-xl">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">inventory_2</span>
                  <div>
                    <p className="text-xs text-outline font-bold uppercase">Available</p>
                    <p className="font-bold text-on-surface">{crop.quantity} {crop.unit}s</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">shopping_cart</span>
                  <div>
                    <p className="text-xs text-outline font-bold uppercase">Min Order</p>
                    <p className="font-bold text-on-surface">{crop.minOrder} {crop.unit}s</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">location_on</span>
                  <div>
                    <p className="text-xs text-outline font-bold uppercase">Location</p>
                    <p className="font-bold text-on-surface">{crop.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">event</span>
                  <div>
                    <p className="text-xs text-outline font-bold uppercase">Harvest Date</p>
                    <p className="font-bold text-on-surface">{new Date(crop.harvestDate).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-bold text-on-surface mb-2">Description</h3>
                <p className="text-on-surface-variant leading-relaxed">{crop.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowQuoteModal(true)}
                  className="flex-1 py-4 bg-gradient-to-r from-tertiary to-tertiary-container text-white font-bold rounded-xl shadow-lg shadow-tertiary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">gavel</span>
                  Send Quote
                </button>
                <Link
                  to="/dealer/chat"
                  className="flex-1 py-4 bg-surface-container-high text-on-surface font-bold rounded-xl hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">chat</span>
                  Message Farmer
                </Link>
              </div>

              {/* Farmer Card */}
              <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/20">
                <h3 className="text-xs font-bold text-outline uppercase tracking-widest mb-4">Seller Information</h3>
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center text-2xl font-black text-primary">
                    {crop.farmer.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-on-surface">{crop.farmer.name}</h4>
                      {crop.farmer.isVerified && (
                        <span className="material-symbols-outlined text-tertiary text-sm icon-filled">verified</span>
                      )}
                    </div>
                    <p className="text-sm text-on-surface-variant mb-2">{crop.farmer.location}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        {renderStars(crop.farmer.rating)}
                        <span className="text-xs text-outline ml-1">({crop.farmer.reviews})</span>
                      </div>
                      <span className="text-xs text-outline">Member since {crop.farmer.memberSince}</span>
                    </div>
                    <p className="text-xs text-primary font-medium mt-2">
                      {crop.farmer.successfulDeals} successful deals
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Quote Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-br from-tertiary to-tertiary-container p-8 text-white relative">
              <button
                onClick={() => setShowQuoteModal(false)}
                className="absolute right-6 top-6 text-white/60 hover:text-white"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <h2 className="text-3xl font-black tracking-tight mb-2">Send Quote</h2>
              <p className="text-white/80 font-medium text-sm">Negotiate price with {crop.farmer.name}</p>
            </div>

            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
                <img src={crop.images[0]} alt={crop.name} className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <h4 className="font-bold text-on-surface">{crop.name}</h4>
                  <p className="text-sm text-primary font-bold">Listed: ₹{crop.price}/{crop.unit}</p>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 ml-1">
                  Your Offer Price (per {crop.unit})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-stone-400">₹</span>
                  <input
                    type="number"
                    value={quotePrice}
                    onChange={(e) => setQuotePrice(e.target.value)}
                    className="w-full bg-stone-100 border-none rounded-2xl py-4 pl-8 pr-4 text-xl font-black text-on-surface focus:ring-2 focus:ring-tertiary/20"
                    placeholder={crop.price.toString()}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 ml-1">
                  Quantity ({crop.unit}s)
                </label>
                <input
                  type="number"
                  value={quoteQuantity}
                  onChange={(e) => setQuoteQuantity(e.target.value)}
                  className="w-full bg-stone-100 border-none rounded-2xl py-4 px-4 text-xl font-black text-on-surface focus:ring-2 focus:ring-tertiary/20"
                  placeholder={crop.quantity.toString()}
                  min={crop.minOrder}
                  max={crop.quantity}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 ml-1">
                  Message (Optional)
                </label>
                <textarea
                  value={quoteMessage}
                  onChange={(e) => setQuoteMessage(e.target.value)}
                  rows={3}
                  className="w-full bg-stone-100 border-none rounded-2xl py-4 px-4 text-sm text-on-surface focus:ring-2 focus:ring-tertiary/20 resize-none"
                  placeholder="Add a note to your quote..."
                />
              </div>

              {quotePrice && quoteQuantity && (
                <div className="bg-tertiary-fixed/30 p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-tertiary uppercase tracking-wider">Total Value</p>
                    <p className="text-2xl font-black text-on-tertiary-fixed">
                      ₹{(parseInt(quotePrice) * parseInt(quoteQuantity)).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-tertiary text-3xl opacity-20">payments</span>
                </div>
              )}

              <button
                onClick={handleSubmitQuote}
                className="w-full py-4 bg-gradient-to-r from-tertiary to-tertiary-container text-white font-black rounded-2xl text-lg shadow-xl shadow-tertiary/20 active:scale-[0.98] transition-all"
              >
                Submit Quote
              </button>
              <p className="text-center text-[10px] text-stone-400 font-medium italic">
                Quotes are valid for 24 hours only.
              </p>
            </div>
          </div>
        </div>
      )}

      <BottomNav />

      <style>{`
        .icon-filled {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  )
}
