import { useState } from 'react'
import Navbar from '../../components/shared/Navbar'
import Footer from '../../components/shared/Footer'

const MOCK_PRICES = [
  { name: 'Tomato', currentPrice: 40, previousPrice: 38, unit: 'kg', trend: 'up', history: [35, 36, 38, 37, 39, 40], mandi: 'Azadpur' },
  { name: 'Potato', currentPrice: 22, previousPrice: 24, unit: 'kg', trend: 'down', history: [25, 24, 23, 24, 23, 22], mandi: 'Azadpur' },
  { name: 'Onion', currentPrice: 32, previousPrice: 32, unit: 'kg', trend: 'stable', history: [30, 31, 32, 31, 32, 32], mandi: 'Lasalgaon' },
  { name: 'Wheat', currentPrice: 2450, previousPrice: 2400, unit: 'quintal', trend: 'up', history: [2350, 2380, 2400, 2420, 2430, 2450], mandi: 'Indore' },
  { name: 'Rice (Basmati)', currentPrice: 3200, previousPrice: 3150, unit: 'quintal', trend: 'up', history: [3000, 3050, 3100, 3120, 3150, 3200], mandi: 'Karnal' },
  { name: 'Mustard', currentPrice: 5100, previousPrice: 4900, unit: 'quintal', trend: 'up', history: [4700, 4800, 4850, 4900, 5000, 5100], mandi: 'Indore' },
  { name: 'Green Chilli', currentPrice: 65, previousPrice: 70, unit: 'kg', trend: 'down', history: [80, 75, 72, 70, 68, 65], mandi: 'Nashik' },
  { name: 'Garlic', currentPrice: 110, previousPrice: 105, unit: 'kg', trend: 'up', history: [95, 98, 100, 102, 105, 110], mandi: 'Indore' },
  { name: 'Ginger', currentPrice: 85, previousPrice: 88, unit: 'kg', trend: 'down', history: [92, 90, 88, 87, 86, 85], mandi: 'Azadpur' },
  { name: 'Cauliflower', currentPrice: 28, previousPrice: 25, unit: 'kg', trend: 'up', history: [22, 23, 24, 25, 26, 28], mandi: 'Azadpur' },
  { name: 'Cabbage', currentPrice: 18, previousPrice: 18, unit: 'kg', trend: 'stable', history: [18, 18, 17, 18, 18, 18], mandi: 'Mumbai' },
  { name: 'Carrot', currentPrice: 35, previousPrice: 32, unit: 'kg', trend: 'up', history: [28, 29, 30, 31, 32, 35], mandi: 'Shimla' }
]

const MANDIS = ['All Mandis', 'Azadpur (Delhi)', 'Vashi (Mumbai)', 'Lasalgaon', 'Indore', 'Karnal', 'Nashik', 'Shimla']

export default function MarketPrices() {
  const [selectedMandi, setSelectedMandi] = useState('All Mandis')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')

  const filteredPrices = MOCK_PRICES
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesMandi = selectedMandi === 'All Mandis' || selectedMandi.includes(p.mandi)
      return matchesSearch && matchesMandi
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'price') return b.currentPrice - a.currentPrice
      if (sortBy === 'trend') {
        const order = { up: 0, stable: 1, down: 2 }
        return order[a.trend] - order[b.trend]
      }
      return 0
    })

  const getChangePercent = (current, previous) => {
    const change = ((current - previous) / previous * 100).toFixed(1)
    return change
  }

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '▲'
      case 'down': return '▼'
      default: return '●'
    }
  }

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-primary'
      case 'down': return 'text-error'
      default: return 'text-stone-400'
    }
  }

  const renderMiniChart = (history, trend) => {
    const max = Math.max(...history)
    const min = Math.min(...history)
    const range = max - min || 1

    return (
      <svg width="80" height="32" className="overflow-visible">
        <path
          d={history.map((val, i) => {
            const x = (i / (history.length - 1)) * 80
            const y = 32 - ((val - min) / range) * 28
            return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
          }).join(' ')}
          fill="none"
          stroke={trend === 'up' ? '#0d631b' : trend === 'down' ? '#ba1a1a' : '#707a6c'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <header className="mb-10">
            <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight mb-2">
              Live Market Prices
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl">
              Real-time mandi prices from major agricultural markets across India. Updated every 30 minutes.
            </p>
          </header>

          {/* Mandi Selection */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {MANDIS.map((mandi) => (
              <button
                key={mandi}
                onClick={() => setSelectedMandi(mandi)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  selectedMandi === mandi
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {mandi}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                search
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search crops..."
                className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:border-primary focus:ring-0 transition-all"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:border-primary focus:ring-0"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="trend">Sort by Trend</option>
            </select>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 bg-primary/10 rounded-xl">
              <p className="text-xs font-bold text-primary uppercase tracking-widest">Rising</p>
              <p className="text-2xl font-black text-primary mt-1">
                {MOCK_PRICES.filter(p => p.trend === 'up').length}
              </p>
            </div>
            <div className="p-4 bg-error/10 rounded-xl">
              <p className="text-xs font-bold text-error uppercase tracking-widest">Falling</p>
              <p className="text-2xl font-black text-error mt-1">
                {MOCK_PRICES.filter(p => p.trend === 'down').length}
              </p>
            </div>
            <div className="p-4 bg-stone-200 rounded-xl">
              <p className="text-xs font-bold text-stone-600 uppercase tracking-widest">Stable</p>
              <p className="text-2xl font-black text-stone-600 mt-1">
                {MOCK_PRICES.filter(p => p.trend === 'stable').length}
              </p>
            </div>
          </div>

          {/* Price Table */}
          <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 p-4 bg-surface-container-high text-xs font-bold text-stone-500 uppercase tracking-widest">
              <div className="col-span-3">Crop</div>
              <div className="col-span-2 text-right">Current Price</div>
              <div className="col-span-2 text-right">Change</div>
              <div className="col-span-3 text-center">7-Day Trend</div>
              <div className="col-span-2 text-right">Mandi</div>
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-outline-variant/10">
              {filteredPrices.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 hover:bg-surface-container-low transition-colors"
                >
                  {/* Mobile Layout */}
                  <div className="md:hidden flex justify-between items-center">
                    <div>
                      <h3 className="font-bold text-on-surface">{item.name}</h3>
                      <p className="text-sm text-stone-500">per {item.unit} • {item.mandi}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-on-surface">₹{item.currentPrice.toLocaleString('en-IN')}</p>
                      <p className={`text-sm font-bold ${getTrendColor(item.trend)}`}>
                        {getTrendIcon(item.trend)} {getChangePercent(item.currentPrice, item.previousPrice)}%
                      </p>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden md:flex col-span-3 items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">eco</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-on-surface">{item.name}</h3>
                      <p className="text-xs text-stone-500">per {item.unit}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex col-span-2 items-center justify-end">
                    <span className="text-lg font-bold text-on-surface">₹{item.currentPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="hidden md:flex col-span-2 items-center justify-end">
                    <span className={`text-sm font-bold ${getTrendColor(item.trend)}`}>
                      {getTrendIcon(item.trend)} {getChangePercent(item.currentPrice, item.previousPrice)}%
                    </span>
                  </div>
                  <div className="hidden md:flex col-span-3 items-center justify-center">
                    {renderMiniChart(item.history, item.trend)}
                  </div>
                  <div className="hidden md:flex col-span-2 items-center justify-end text-xs text-stone-500">
                    {item.mandi}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {filteredPrices.length === 0 && (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-stone-300 mb-4">search_off</span>
              <p className="text-xl font-bold text-stone-500">No crops found</p>
              <p className="text-stone-400 mt-2">Try a different search term or mandi</p>
            </div>
          )}

          {/* Info Card */}
          <div className="mt-8 p-6 bg-surface-container-low rounded-2xl flex items-start gap-4">
            <span className="material-symbols-outlined text-tertiary">info</span>
            <div>
              <h4 className="font-bold text-on-surface mb-1">About Market Prices</h4>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Prices are sourced from official mandi data feeds and updated every 30 minutes during trading hours.
                Actual transaction prices may vary based on quality, quantity, and direct negotiation between farmers and buyers.
                Use these prices as a reference when creating listings or making offers.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 p-8 bg-gradient-to-r from-primary to-primary-container rounded-2xl text-center text-white">
            <h2 className="font-headline text-2xl font-black mb-2">Start Trading Today</h2>
            <p className="text-primary-fixed mb-6">Join thousands of farmers and dealers on FarmDirect</p>
            <div className="flex gap-4 justify-center">
              <a
                href="/register"
                className="px-8 py-3 bg-white text-primary font-bold rounded-xl hover:bg-primary-fixed transition-colors"
              >
                Register Now
              </a>
              <a
                href="/login"
                className="px-8 py-3 bg-white/20 text-white font-bold rounded-xl hover:bg-white/30 transition-colors"
              >
                Login
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
