import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const MOCK_INQUIRIES = [
  {
    id: 1,
    cropName: 'Premium Hybrid Tomato',
    farmerName: 'Sunil Deshmukh',
    location: 'Nashik',
    price: 24000,
    quantity: '500 KG',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    cropName: 'Red Onions (Grade A)',
    farmerName: 'Amit Pal',
    location: 'Indore',
    price: 68500,
    quantity: '2 Tons',
    image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=200&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    cropName: 'Jyoti Potatoes',
    farmerName: 'Gurbaksh S.',
    location: 'Jalandhar',
    price: 18200,
    quantity: '1 Ton',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber59?w=200&auto=format&fit=crop&q=60'
  }
]

const MOCK_SAVED = [
  {
    id: 1,
    name: 'Basmati Paddy',
    location: 'Haryana',
    quantity: '5 Tons',
    price: 32000,
    isNew: true,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=200&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Sweet Corn',
    location: 'Karnataka',
    quantity: '10 Tons',
    price: 15500,
    isVerified: true,
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=200&auto=format&fit=crop&q=60'
  }
]

const MOCK_PRICE_DATA = [
  { week: 'Week 1', tomato: 35, potato: 50 },
  { week: 'Week 2', tomato: 50, potato: 35 },
  { week: 'Week 3', tomato: 75, potato: 50 },
  { week: 'Week 4', tomato: 65, potato: 75 },
  { week: 'Current', tomato: 85, potato: 65 }
]

export default function DealerDashboard() {
  const { user } = useAuthStore()

  const stats = {
    experience: '12 Years',
    rating: 4.9,
    reviews: 240,
    tradeVolume: '450+ Tons/yr'
  }

  return (
    <div className="bg-surface min-h-screen">
      <Sidebar role="dealer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md px-6 py-3 flex justify-between items-center shadow-sm shadow-stone-200/50">
          <span className="text-green-800 font-headline font-bold text-lg tracking-tight uppercase">
            Dealer Terminal
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-stone-100 rounded-full px-4 py-1.5 gap-2">
              <span className="material-symbols-outlined text-stone-500 text-sm">search</span>
              <input
                className="bg-transparent border-none text-sm focus:ring-0 w-32 md:w-64"
                placeholder="Search crops..."
                type="text"
              />
            </div>
            <button className="p-2 text-stone-600 hover:bg-stone-100/50 rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
          {/* Profile Section */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-8 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="w-32 h-32 rounded-xl overflow-hidden shrink-0 bg-primary-fixed">
                {user?.profilePhoto ? (
                  <img src={user.profilePhoto} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-4xl font-black text-primary">
                    {user?.name?.charAt(0) || 'D'}
                  </div>
                )}
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                  <h2 className="text-3xl font-black text-on-surface">{user?.name || 'Dealer Name'}</h2>
                  <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                    {user?.businessType || 'Wholesale'}
                  </span>
                </div>
                <p className="text-on-surface-variant font-medium mb-4 italic">
                  "Sourcing premium quality produce for {user?.location?.state || 'India'}'s retail chains."
                </p>
                <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                  <div className="flex flex-col">
                    <span className="text-xs text-outline font-bold uppercase tracking-widest">Experience</span>
                    <span className="text-xl font-bold text-primary">{stats.experience}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-outline font-bold uppercase tracking-widest">Rating</span>
                    <div className="flex items-center gap-1 text-tertiary">
                      <span className="material-symbols-outlined text-lg icon-filled">star</span>
                      <span className="text-xl font-bold">{stats.rating}</span>
                      <span className="text-xs text-outline">({stats.reviews} reviews)</span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-outline font-bold uppercase tracking-widest">Trade Volume</span>
                    <span className="text-xl font-bold text-on-surface">{stats.tradeVolume}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Insights Card */}
            <div className="bg-primary-container rounded-xl p-8 text-white relative overflow-hidden group">
              <div className="relative z-10 flex flex-col h-full">
                <h3 className="text-xl font-bold mb-2">Market Insights</h3>
                <p className="text-primary-fixed text-sm mb-6">
                  Potato prices are expected to rise by 12% next week in your region.
                </p>
                <Link
                  to="/dealer/browse"
                  className="mt-auto bg-white text-primary px-6 py-2 rounded-full font-bold text-sm hover:bg-primary-fixed transition-colors inline-block text-center"
                >
                  View Analysis
                </Link>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-9xl opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                trending_up
              </span>
            </div>
          </section>

          {/* Price Trends */}
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-green-800 tracking-tight">Price Trend for Top Crops</h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1 text-xs font-bold bg-surface-container px-3 py-1 rounded-full text-on-surface-variant">
                  <span className="w-2 h-2 rounded-full bg-primary"></span> Tomatoes
                </span>
                <span className="flex items-center gap-1 text-xs font-bold bg-surface-container px-3 py-1 rounded-full text-on-surface-variant">
                  <span className="w-2 h-2 rounded-full bg-tertiary"></span> Potatoes
                </span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/20">
              <div className="h-64 flex items-end gap-4">
                {MOCK_PRICE_DATA.map((data, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end gap-1">
                    <div className="w-full bg-primary/20 rounded-t relative" style={{ height: `${data.tomato}%` }}>
                      <div className="absolute bottom-0 w-full bg-primary rounded-t h-full hover:opacity-80 transition-opacity" />
                    </div>
                    <div className="w-full bg-tertiary/20 rounded-t relative" style={{ height: `${data.potato}%` }}>
                      <div className="absolute bottom-0 w-full bg-tertiary rounded-t h-full hover:opacity-80 transition-opacity" />
                    </div>
                    <span className="text-[10px] font-bold text-outline text-center uppercase tracking-tighter mt-2">
                      {data.week}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Lists Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Active Inquiries */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-on-surface">Active Inquiries</h3>
                <Link to="/dealer/chat" className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {MOCK_INQUIRIES.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-surface-container-low hover:bg-surface-container-highest transition-colors rounded-xl p-5 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-stone-200">
                      <img src={item.image} alt={item.cropName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-on-surface truncate">{item.cropName}</h4>
                      <p className="text-xs text-on-surface-variant">
                        Farmer: {item.farmerName} • {item.location}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-black text-primary">₹{item.price.toLocaleString('en-IN')}</p>
                      <p className="text-[10px] text-outline font-bold uppercase">{item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Saved Listings */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-on-surface">Saved Listings</h3>
                <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">
                  Manage
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_SAVED.map((item) => (
                  <div
                    key={item.id}
                    className="bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant/20 group"
                  >
                    <div className="h-32 relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <button className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur shadow flex items-center justify-center text-tertiary">
                        <span className="material-symbols-outlined text-sm icon-filled">bookmark</span>
                      </button>
                    </div>
                    <div className="p-4">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-sm text-on-surface">{item.name}</h4>
                        {item.isNew && (
                          <span className="text-[10px] font-bold text-tertiary bg-tertiary-fixed px-1.5 py-0.5 rounded">NEW</span>
                        )}
                        {item.isVerified && (
                          <span className="text-[10px] font-bold text-primary bg-secondary-container px-1.5 py-0.5 rounded">VERIFIED</span>
                        )}
                      </div>
                      <p className="text-xs text-on-surface-variant mb-3">{item.location} • {item.quantity} available</p>
                      <div className="flex items-center justify-between">
                        <p className="font-black text-on-surface">
                          ₹{item.price.toLocaleString('en-IN')}
                          <span className="text-[10px] font-normal text-outline">/ton</span>
                        </p>
                        <Link to={`/dealer/crop/${item.id}`} className="text-primary font-bold text-xs">
                          Bid Now
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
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
