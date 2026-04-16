import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const MOCK_MARKET_PRICES = [
  { name: 'Tomato', price: 40, unit: 'kg', change: 2 },
  { name: 'Potato', price: 22, unit: 'kg', change: -1 },
  { name: 'Wheat', price: 2450, unit: 'quintal', change: 0.5 },
  { name: 'Onion', price: 32, unit: 'kg', change: 0 },
  { name: 'Mustard', price: 5100, unit: 'quintal', change: 4 },
  { name: 'Green Chilli', price: 65, unit: 'kg', change: -3 },
]

const MOCK_CROPS = [
  {
    id: 1,
    name: 'Hybrid Red Tomatoes',
    quantity: 500,
    unit: 'kg',
    pricePerUnit: 40,
    status: 'active',
    listedDate: '12 Oct 2024',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Jyoti Potatoes (A-Grade)',
    quantity: 1200,
    unit: 'kg',
    pricePerUnit: 22,
    status: 'sold_out',
    listedDate: '05 Oct 2024',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber59?w=200&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    name: 'White Desi Garlic',
    quantity: 200,
    unit: 'kg',
    pricePerUnit: 110,
    status: 'pending',
    listedDate: 'Yesterday',
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=200&auto=format&fit=crop&q=60'
  }
]

const MOCK_CHATS = [
  { from: 'Amit Traders', message: 'Is the Potato lot still available for immediate pickup?', isNew: true },
  { from: 'Reliance Fresh Bulk', message: 'Please share the organic certification for the Wheat.', isNew: false }
]

const MOCK_HARVESTS = [
  { date: '28', month: 'Oct', crop: 'Basmati Rice (Section B)', expected: '1.5 Tons' },
  { date: '12', month: 'Nov', crop: 'Mustard Seeds', expected: 'Sowing Status: Bloom' }
]

export default function FarmerDashboard() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState({
    totalSales: 142500,
    activeLeads: 24,
    profileViews: 842,
    trustScore: 98
  })

  const getStatusStyle = (status) => {
    switch (status) {
      case 'active':
        return 'bg-primary/10 text-primary'
      case 'sold_out':
        return 'bg-stone-200 text-stone-600'
      case 'pending':
        return 'bg-tertiary/10 text-tertiary'
      default:
        return 'bg-stone-200 text-stone-600'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Active'
      case 'sold_out': return 'Sold Out'
      case 'pending': return 'Pending Verification'
      default: return status
    }
  }

  return (
    <div className="bg-surface min-h-screen">
      <Sidebar role="farmer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        {/* Market Price Ticker */}
        <div className="bg-white/80 backdrop-blur-md sticky top-0 w-full z-30 shadow-sm shadow-stone-200/50">
          <div className="flex items-center border-b border-outline-variant/10">
            <div className="bg-tertiary text-on-tertiary px-4 py-3 font-bold text-xs uppercase tracking-widest flex items-center gap-2 z-10">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              Live Market
            </div>
            <div className="ticker-wrap flex-1 bg-surface-container-low overflow-hidden py-3">
              <div className="ticker flex gap-12 text-sm font-medium text-on-surface-variant animate-marquee">
                {MOCK_MARKET_PRICES.map((item, i) => (
                  <span key={i} className="whitespace-nowrap">
                    {item.name}{' '}
                    <span className={item.change > 0 ? 'text-primary' : item.change < 0 ? 'text-error' : 'text-on-surface'}>
                      ₹{item.price}/{item.unit}
                    </span>{' '}
                    <span className={`text-[10px] ${item.change > 0 ? 'text-primary' : item.change < 0 ? 'text-error' : 'text-stone-400'}`}>
                      {item.change > 0 ? '▲' : item.change < 0 ? '▼' : '●'} {Math.abs(item.change)}%
                    </span>
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4 px-6 border-l border-outline-variant/10">
              <span className="material-symbols-outlined text-stone-500 cursor-pointer hover:text-primary transition-colors">notifications</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 md:p-10 space-y-10">
          {/* Welcome Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-headline text-lg text-primary font-bold tracking-tight">FarmDirect Dashboard</p>
              <h2 className="font-headline text-4xl md:text-5xl font-black text-on-surface mt-2 tracking-tighter">
                Welcome back, {user?.name?.split(' ')[0] || 'Farmer'}.
              </h2>
            </div>
            <div className="flex gap-3">
              <Link
                to="/farmer/add-crop"
                className="px-6 py-3 bg-tertiary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-tertiary-container transition-all active:scale-95 duration-200"
              >
                <span className="material-symbols-outlined">add_box</span>
                Add New Crop Listing
              </Link>
            </div>
          </header>

          {/* Main Grid */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Listed Crops */}
            <div className="md:col-span-8 bg-surface-container-lowest rounded-xl p-6 shadow-sm shadow-stone-200/50">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-headline text-xl font-bold text-on-surface">Listed Crops</h3>
                <Link to="/farmer/my-listings" className="text-sm font-semibold text-primary hover:underline">
                  View all inventory
                </Link>
              </div>
              <div className="space-y-4">
                {MOCK_CROPS.map((crop) => (
                  <div key={crop.id} className="flex items-center justify-between p-4 bg-surface rounded-lg group hover:bg-surface-container-low transition-colors duration-300">
                    <div className="flex items-center gap-4">
                      <img
                        src={crop.image}
                        alt={crop.name}
                        className="w-16 h-16 rounded-md object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-on-surface">{crop.name}</h4>
                        <p className="text-xs text-stone-500 mt-1">
                          Listed: {crop.listedDate} • {crop.quantity}{crop.unit}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${getStatusStyle(crop.status)}`}>
                        {getStatusLabel(crop.status)}
                      </span>
                      <span className="text-sm font-bold text-on-surface">₹{crop.pricePerUnit}/{crop.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="md:col-span-4 space-y-6">
              {/* Chat Notifications */}
              <div className="bg-surface-container-high rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-on-surface flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">chat_bubble</span>
                    Unread Chats
                  </h3>
                  <span className="bg-tertiary text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                    {MOCK_CHATS.filter(c => c.isNew).length} NEW
                  </span>
                </div>
                <div className="space-y-3">
                  {MOCK_CHATS.map((chat, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-lg ${chat.isNew ? 'bg-surface-container-lowest border-l-4 border-primary' : 'bg-surface-container-lowest/50 opacity-80'}`}
                    >
                      <p className={`text-xs font-bold mb-1 ${chat.isNew ? 'text-primary' : 'text-stone-600'}`}>
                        {chat.from}
                      </p>
                      <p className={`text-sm truncate ${chat.isNew ? 'text-on-surface-variant' : 'text-stone-500'}`}>
                        "{chat.message}"
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  to="/farmer/chat"
                  className="w-full mt-4 py-2 text-xs font-bold text-primary uppercase tracking-widest hover:bg-primary/5 transition-colors rounded-lg block text-center"
                >
                  Open Inbox
                </Link>
              </div>

              {/* Harvest Calendar */}
              <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20">
                <h3 className="font-headline text-lg font-bold text-on-surface mb-4">Harvest Calendar</h3>
                <div className="space-y-4">
                  {MOCK_HARVESTS.map((harvest, i) => (
                    <div key={i} className={`flex gap-4 ${i > 0 ? 'opacity-60' : ''}`}>
                      <div className="flex-shrink-0 w-12 h-12 bg-surface-container flex flex-col items-center justify-center rounded-lg border border-outline-variant/20">
                        <span className="text-[10px] font-bold text-stone-500 uppercase">{harvest.month}</span>
                        <span className="text-lg font-black text-on-surface leading-none">{harvest.date}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-on-surface">{harvest.crop}</p>
                        <p className="text-xs text-stone-500">Expected: {harvest.expected}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-6 py-3 border border-outline-variant text-xs font-bold text-stone-600 rounded-xl hover:bg-stone-50 transition-colors">
                  Manage Calendar
                </button>
              </div>
            </div>
          </section>

          {/* Quick Stats */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-6 bg-surface-container-low rounded-xl border-b-4 border-primary">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Total Sales</p>
              <p className="text-3xl font-black text-on-surface">₹{stats.totalSales.toLocaleString('en-IN')}</p>
              <p className="text-xs text-primary mt-2 flex items-center gap-1 font-bold">
                <span className="material-symbols-outlined text-sm">arrow_upward</span> +12% this month
              </p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-xl border-b-4 border-tertiary">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Active Leads</p>
              <p className="text-3xl font-black text-on-surface">{stats.activeLeads}</p>
              <p className="text-xs text-on-tertiary-fixed-variant mt-2 font-bold">8 high-priority buyers</p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-xl border-b-4 border-stone-300">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Profile Views</p>
              <p className="text-3xl font-black text-on-surface">{stats.profileViews}</p>
              <p className="text-xs text-stone-400 mt-2 font-bold">Most views from Delhi NCR</p>
            </div>
            <div className="p-6 bg-surface-container-low rounded-xl border-b-4 border-green-800">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Trust Score</p>
              <p className="text-3xl font-black text-on-surface">{stats.trustScore}%</p>
              <div className="flex mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="material-symbols-outlined text-sm text-tertiary icon-filled">star</span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <BottomNav />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .ticker-wrap {
          overflow: hidden;
          white-space: nowrap;
        }
        .icon-filled {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  )
}
