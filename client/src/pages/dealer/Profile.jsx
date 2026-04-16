import { useState } from 'react'
import { useAuthStore } from '../../store/authStore'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const MOCK_REVIEWS = [
  {
    id: 1,
    author: 'Ramesh Kumar',
    role: 'Farmer',
    rating: 5,
    comment: 'Very professional buyer. Payment was prompt and communication was clear throughout.',
    date: '2024-10-15',
    crop: 'Hybrid Tomatoes'
  },
  {
    id: 2,
    author: 'Sunita Devi',
    role: 'Farmer',
    rating: 5,
    comment: 'Great experience working with this dealer. Fair pricing and smooth transaction.',
    date: '2024-10-01',
    crop: 'Red Onion'
  },
  {
    id: 3,
    author: 'Vikram Singh',
    role: 'Farmer',
    rating: 4,
    comment: 'Good buyer, reliable payments. Would recommend to other farmers.',
    date: '2024-09-20',
    crop: 'Sharbati Wheat'
  }
]

export default function DealerProfile() {
  const { user, logout } = useAuthStore()
  const [activeTab, setActiveTab] = useState('overview')

  const stats = {
    totalPurchases: 4850000,
    activeDeal: 12,
    completedDeals: 156,
    averageRating: 4.9,
    totalReviews: 89,
    memberSince: '2019'
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={`material-symbols-outlined text-sm ${i < rating ? 'text-tertiary icon-filled' : 'text-stone-300'}`}
      >
        star
      </span>
    ))
  }

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="dealer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12">
          {/* Profile Header */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm mb-8">
            {/* Cover */}
            <div className="h-32 md:h-48 bg-gradient-to-r from-tertiary to-tertiary-container relative">
              <div className="absolute inset-0 bg-black/10" />
            </div>

            {/* Profile Info */}
            <div className="px-6 pb-6 -mt-16 md:-mt-20 relative">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                {/* Avatar */}
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-white border-4 border-white shadow-xl overflow-hidden">
                  {user?.profilePhoto ? (
                    <img src={user.profilePhoto} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-tertiary-fixed flex items-center justify-center text-4xl md:text-5xl font-black text-tertiary">
                      {user?.name?.charAt(0)?.toUpperCase() || 'D'}
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 md:pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl md:text-3xl font-black text-on-surface">{user?.name || 'Dealer Name'}</h1>
                    {user?.isVerified && (
                      <span className="material-symbols-outlined text-tertiary icon-filled">verified</span>
                    )}
                    <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2 py-0.5 rounded-full uppercase">
                      {user?.businessType || 'Wholesale'}
                    </span>
                  </div>
                  <p className="text-on-surface-variant">
                    {user?.location?.district}, {user?.location?.state}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1">
                      {renderStars(Math.round(stats.averageRating))}
                      <span className="text-sm font-bold text-stone-500 ml-1">({stats.averageRating})</span>
                    </div>
                    <span className="text-sm text-stone-500">•</span>
                    <span className="text-sm text-stone-500">{stats.totalReviews} reviews from farmers</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="px-6 py-2 bg-surface-container-high text-on-surface font-semibold rounded-xl hover:bg-surface-container-highest transition-colors">
                    Edit Profile
                  </button>
                  <button
                    onClick={logout}
                    className="px-6 py-2 bg-error/10 text-error font-semibold rounded-xl hover:bg-error/20 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {[
              { value: 'overview', label: 'Overview' },
              { value: 'reviews', label: 'Reviews' },
              { value: 'verification', label: 'Verification' }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === tab.value
                    ? 'bg-tertiary text-white'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Grid */}
              <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-6 bg-surface-container-lowest rounded-xl">
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Total Purchases</p>
                  <p className="text-2xl font-black text-on-surface">₹{(stats.totalPurchases / 100000).toFixed(1)}L</p>
                </div>
                <div className="p-6 bg-surface-container-lowest rounded-xl">
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Active Deals</p>
                  <p className="text-2xl font-black text-on-surface">{stats.activeDeal}</p>
                </div>
                <div className="p-6 bg-surface-container-lowest rounded-xl">
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Completed</p>
                  <p className="text-2xl font-black text-on-surface">{stats.completedDeals}</p>
                </div>
                <div className="p-6 bg-surface-container-lowest rounded-xl">
                  <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Member Since</p>
                  <p className="text-2xl font-black text-on-surface">{stats.memberSince}</p>
                </div>
              </section>

              {/* Business Info */}
              <section className="bg-surface-container-lowest rounded-xl p-6">
                <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Business Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">store</span>
                    <div>
                      <p className="text-xs text-stone-500">Business Type</p>
                      <p className="font-medium text-on-surface">{user?.businessType || 'Wholesale'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">email</span>
                    <div>
                      <p className="text-xs text-stone-500">Email</p>
                      <p className="font-medium text-on-surface">{user?.email || 'email@example.com'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">phone</span>
                    <div>
                      <p className="text-xs text-stone-500">Phone</p>
                      <p className="font-medium text-on-surface">{user?.phone || '+91 98765 43210'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">location_on</span>
                    <div>
                      <p className="text-xs text-stone-500">Location</p>
                      <p className="font-medium text-on-surface">
                        {user?.location?.address || user?.location?.district || 'Address not set'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">receipt_long</span>
                    <div>
                      <p className="text-xs text-stone-500">GST Number</p>
                      <p className="font-medium text-on-surface">{user?.gstNumber || 'Not provided'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary">local_shipping</span>
                    <div>
                      <p className="text-xs text-stone-500">Has Transport</p>
                      <p className="font-medium text-on-surface">{user?.hasTransport ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* Reviews Tab */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-headline text-lg font-bold text-on-surface">
                  Reviews from Farmers ({MOCK_REVIEWS.length})
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-black text-on-surface">{stats.averageRating}</span>
                  <div className="flex">{renderStars(Math.round(stats.averageRating))}</div>
                </div>
              </div>

              {MOCK_REVIEWS.map((review) => (
                <div key={review.id} className="bg-surface-container-lowest rounded-xl p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary font-bold">
                        {review.author.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{review.author}</p>
                        <p className="text-xs text-stone-500">{review.role}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex">{renderStars(review.rating)}</div>
                      <p className="text-xs text-stone-500 mt-1">
                        {new Date(review.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <p className="text-on-surface-variant leading-relaxed">{review.comment}</p>
                  <p className="text-xs text-primary font-medium mt-3">
                    Transaction: {review.crop}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Verification Tab */}
          {activeTab === 'verification' && (
            <div className="space-y-6">
              <div className="bg-surface-container-lowest rounded-xl p-6">
                <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Verification Status</h3>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-surface-container rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-tertiary icon-filled">check_circle</span>
                      <div>
                        <p className="font-medium text-on-surface">Email Verified</p>
                        <p className="text-xs text-stone-500">{user?.email}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-xs font-bold rounded-full">Verified</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-container rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-tertiary icon-filled">check_circle</span>
                      <div>
                        <p className="font-medium text-on-surface">Phone Verified</p>
                        <p className="text-xs text-stone-500">{user?.phone}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-xs font-bold rounded-full">Verified</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-container rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className={`material-symbols-outlined ${user?.gstNumber ? 'text-tertiary icon-filled' : 'text-stone-400'}`}>
                        {user?.gstNumber ? 'check_circle' : 'pending'}
                      </span>
                      <div>
                        <p className="font-medium text-on-surface">GST Verification</p>
                        <p className="text-xs text-stone-500">Business identity verification</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${
                      user?.gstNumber
                        ? 'bg-tertiary/10 text-tertiary'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {user?.gstNumber ? 'Verified' : 'Pending'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-surface-container rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-stone-400">pending</span>
                      <div>
                        <p className="font-medium text-on-surface">Bank Account</p>
                        <p className="text-xs text-stone-500">For making payments</p>
                      </div>
                    </div>
                    <button className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                      Add Now
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-surface-container-low rounded-xl flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">info</span>
                <div>
                  <h4 className="font-bold text-on-surface mb-1">Verified Buyer Benefits</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Verified buyers get priority access to premium listings, faster responses from farmers,
                    and exclusive bulk deal notifications. Complete your verification to unlock these benefits.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <BottomNav />

      <style>{`
        .icon-filled {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  )
}
