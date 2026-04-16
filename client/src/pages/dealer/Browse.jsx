import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const CROP_TYPES = ['All', 'Tomato', 'Onion', 'Potato', 'Wheat', 'Rice', 'Carrot', 'Cabbage']

const MOCK_CROPS = [
  {
    id: 1,
    name: 'Hybrid Red Tomatoes',
    farmer: { name: 'Ramesh Kumar', rating: 4.8 },
    price: 2400,
    unit: 'quintal',
    quantity: 45,
    location: 'Nashik, MH',
    isVerified: true,
    tags: ['VERIFIED'],
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Red Nasik Onion',
    farmer: { name: 'Sunita Devi', rating: 4.5 },
    price: 1850,
    unit: 'quintal',
    quantity: 120,
    location: 'Indore, MP',
    isOrganic: true,
    tags: ['ORGANIC'],
    image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    name: 'Jyoti Potatoes',
    farmer: { name: 'Arun Patel', rating: 4.2 },
    price: 1200,
    unit: 'quintal',
    quantity: 300,
    location: 'Surat, GJ',
    tags: [],
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber59?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 4,
    name: 'Sharbati Wheat',
    farmer: { name: 'Vikram Singh', rating: 4.9 },
    price: 3200,
    unit: 'quintal',
    quantity: 1200,
    location: 'Sehore, MP',
    isVerified: true,
    tags: ['VERIFIED'],
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 5,
    name: 'Desi Carrots',
    farmer: { name: 'Lata Mangesh', rating: 4.3 },
    price: 1500,
    unit: 'quintal',
    quantity: 80,
    location: 'Shimla, HP',
    tags: [],
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 6,
    name: 'Premium Basmati Rice',
    farmer: { name: 'Harpal Singh', rating: 4.7 },
    price: 4500,
    unit: 'quintal',
    quantity: 500,
    location: 'Karnal, HR',
    isVerified: true,
    isOrganic: true,
    tags: ['VERIFIED', 'ORGANIC'],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=60'
  }
]

export default function Browse() {
  const [selectedCrop, setSelectedCrop] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [viewMode, setViewMode] = useState('grid')

  const filteredCrops = MOCK_CROPS.filter(crop => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      crop.farmer.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCrop = selectedCrop === 'All' || crop.name.toLowerCase().includes(selectedCrop.toLowerCase())
    return matchesSearch && matchesCrop
  })

  const renderStars = (rating) => {
    return (
      <div className="flex items-center text-tertiary">
        <span className="material-symbols-outlined text-sm icon-filled">star</span>
        <span className="text-xs font-bold ml-0.5">{rating}</span>
      </div>
    )
  }

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="dealer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md shadow-sm shadow-stone-200/50">
          <div className="flex justify-between items-center px-6 py-3 max-w-screen-2xl mx-auto">
            <div className="flex items-center gap-8">
              <span className="text-2xl font-black text-green-800 tracking-tighter font-headline">FarmDirect</span>
              <nav className="hidden md:flex gap-6">
                <Link to="/dealer/dashboard" className="text-stone-600 font-medium hover:text-green-800 px-3 py-1">
                  Home
                </Link>
                <span className="text-green-800 font-bold border-b-2 border-green-800 px-3 py-1">
                  Marketplace
                </span>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-stone-100/50 rounded-full">
                <span className="material-symbols-outlined text-green-800">notifications</span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex gap-8 px-6 py-8 max-w-screen-2xl mx-auto">
          {/* Sidebar Filters */}
          <aside className="hidden lg:block w-72 shrink-0 space-y-8">
            <div className="bg-surface-container-low p-6 rounded-xl space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-lg text-on-surface">Filters</h2>
                <button className="text-primary text-sm font-semibold hover:underline">Clear All</button>
              </div>

              {/* Crop Type */}
              <div className="space-y-3">
                <h3 className="font-bold text-on-surface-variant">Crop Type</h3>
                <div className="space-y-2">
                  {CROP_TYPES.slice(1).map((crop) => (
                    <label key={crop} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedCrop === crop}
                        onChange={() => setSelectedCrop(selectedCrop === crop ? 'All' : crop)}
                        className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors">
                        {crop}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-3">
                <h3 className="font-bold text-on-surface-variant">Location</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="State or City..."
                    className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-3 text-sm focus:ring-primary"
                  />
                  <span className="material-symbols-outlined absolute right-3 top-3 text-outline text-lg">
                    location_on
                  </span>
                </div>
              </div>

              {/* Quantity Range */}
              <div className="space-y-3">
                <h3 className="font-bold text-on-surface-variant">Quantity (Quintals)</h3>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    className="w-1/2 bg-surface-container-highest border-none rounded-lg px-3 py-2 text-sm focus:ring-primary"
                  />
                  <span className="text-outline">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    className="w-1/2 bg-surface-container-highest border-none rounded-lg px-3 py-2 text-sm focus:ring-primary"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-3">
                <h3 className="font-bold text-on-surface-variant">Price Range (₹)</h3>
                <input type="range" className="w-full accent-primary" min="0" max="50000" />
                <div className="flex justify-between text-xs font-bold text-outline">
                  <span>₹1,000</span>
                  <span>₹50,000+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <section className="flex-1 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-black text-on-surface tracking-tight mb-2 font-headline">
                  Marketplace Deals
                </h1>
                <p className="text-on-surface-variant max-w-xl">
                  Connecting you directly with 4,500+ verified farmers across the country for the freshest seasonal yields.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center bg-surface-container-low p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline'}`}
                  >
                    <span className="material-symbols-outlined">grid_view</span>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-surface-container-lowest shadow-sm text-primary' : 'text-outline'}`}
                  >
                    <span className="material-symbols-outlined">list</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Crop Type Pills */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {CROP_TYPES.map((crop) => (
                <button
                  key={crop}
                  onClick={() => setSelectedCrop(crop)}
                  className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                    selectedCrop === crop
                      ? 'bg-primary text-white'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
                >
                  {crop}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative lg:hidden">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
                search
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search crops or farmers..."
                className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:border-primary focus:ring-0"
              />
            </div>

            {/* Crop Grid */}
            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
              {filteredCrops.map((crop) => (
                <Link
                  key={crop.id}
                  to={`/dealer/crop/${crop.id}`}
                  className="bg-surface-container-lowest rounded-xl overflow-hidden group hover:translate-y-[-4px] transition-all duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={crop.image}
                      alt={crop.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      {crop.isVerified && (
                        <span className="bg-tertiary text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px] icon-filled">verified</span> VERIFIED
                        </span>
                      )}
                      {crop.isOrganic && (
                        <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
                          <span className="material-symbols-outlined text-[12px] icon-filled">eco</span> ORGANIC
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-on-surface">{crop.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-semibold text-on-surface-variant">{crop.farmer.name}</span>
                          {renderStars(crop.farmer.rating)}
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-2xl font-black text-on-surface">₹{crop.price.toLocaleString('en-IN')}</span>
                        <span className="text-xs font-bold text-outline uppercase">per {crop.unit}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 py-3 border-y border-outline-variant/10">
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                        <div>
                          <p className="text-[10px] text-outline font-bold uppercase tracking-wider">Location</p>
                          <p className="text-xs font-bold text-on-surface">{crop.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-xl">inventory_2</span>
                        <div>
                          <p className="text-[10px] text-outline font-bold uppercase tracking-wider">Quantity</p>
                          <p className="text-xs font-bold text-on-surface">{crop.quantity} Quintals</p>
                        </div>
                      </div>
                    </div>

                    <button className="w-full py-3 bg-gradient-to-r from-tertiary to-tertiary-container text-white font-bold rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-tertiary/10">
                      Quote Price <span className="material-symbols-outlined text-sm">gavel</span>
                    </button>
                  </div>
                </Link>
              ))}
            </div>

            {filteredCrops.length === 0 && (
              <div className="text-center py-20">
                <span className="material-symbols-outlined text-6xl text-stone-300 mb-4">search_off</span>
                <p className="text-xl font-bold text-stone-500">No crops found</p>
                <p className="text-stone-400 mt-2">Try adjusting your filters</p>
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 pt-8">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-outline">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface font-bold">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface font-bold">3</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-outline">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </section>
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
