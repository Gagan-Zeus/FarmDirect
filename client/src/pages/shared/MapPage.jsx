import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../../components/shared/Navbar'
import Footer from '../../components/shared/Footer'

// Mock farmer locations
const MOCK_FARMERS = [
  { id: 1, name: 'Ramesh Kumar', crop: 'Tomatoes', lat: 19.9975, lng: 73.7898, state: 'Maharashtra', rating: 4.8 },
  { id: 2, name: 'Sunita Devi', crop: 'Onion', lat: 22.7196, lng: 75.8577, state: 'Madhya Pradesh', rating: 4.5 },
  { id: 3, name: 'Arun Patel', crop: 'Potato', lat: 21.1702, lng: 72.8311, state: 'Gujarat', rating: 4.2 },
  { id: 4, name: 'Vikram Singh', crop: 'Wheat', lat: 23.2599, lng: 77.4126, state: 'Madhya Pradesh', rating: 4.9 },
  { id: 5, name: 'Harpal Singh', crop: 'Rice', lat: 29.9695, lng: 76.8783, state: 'Haryana', rating: 4.7 },
  { id: 6, name: 'Lata Mangesh', crop: 'Carrot', lat: 31.1048, lng: 77.1734, state: 'Himachal Pradesh', rating: 4.3 },
  { id: 7, name: 'Ravi Kumar', crop: 'Cabbage', lat: 12.9716, lng: 77.5946, state: 'Karnataka', rating: 4.6 },
  { id: 8, name: 'Anita Sharma', crop: 'Green Chilli', lat: 26.9124, lng: 75.7873, state: 'Rajasthan', rating: 4.4 },
]

const INDIAN_STATES = [
  'All States', 'Andhra Pradesh', 'Bihar', 'Gujarat', 'Haryana', 'Himachal Pradesh',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
]

export default function MapPage() {
  const mapRef = useRef(null)
  const [selectedState, setSelectedState] = useState('All States')
  const [selectedCrop, setSelectedCrop] = useState('All')
  const [mapLoaded, setMapLoaded] = useState(false)

  const filteredFarmers = MOCK_FARMERS.filter(farmer => {
    const matchesState = selectedState === 'All States' || farmer.state === selectedState
    const matchesCrop = selectedCrop === 'All' || farmer.crop.toLowerCase().includes(selectedCrop.toLowerCase())
    return matchesState && matchesCrop
  })

  // Initialize map (using a simple div placeholder - in production use Leaflet)
  useEffect(() => {
    // In production, initialize Leaflet map here
    setMapLoaded(true)
  }, [])

  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      <main className="pt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <header className="mb-8">
            <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight mb-2">
              Farmer Map
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl">
              Explore verified farmers across India. Find fresh produce directly from the source.
            </p>
          </header>

          {/* Filters */}
          <div className="flex flex-wrap gap-4 mb-6">
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:border-primary focus:ring-0"
            >
              {INDIAN_STATES.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>

            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="px-4 py-2 bg-surface-container-lowest border border-outline-variant/20 rounded-xl focus:border-primary focus:ring-0"
            >
              <option value="All">All Crops</option>
              <option value="Tomato">Tomato</option>
              <option value="Potato">Potato</option>
              <option value="Onion">Onion</option>
              <option value="Wheat">Wheat</option>
              <option value="Rice">Rice</option>
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Container */}
            <div className="lg:col-span-2">
              <div
                ref={mapRef}
                className="w-full h-[500px] bg-surface-container rounded-2xl overflow-hidden relative"
              >
                {/* Placeholder map background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-tertiary/5">
                  <img
                    src="https://images.unsplash.com/photo-1524661135-423995b7a7d6?w=800&auto=format&fit=crop&q=60"
                    alt="India Map"
                    className="w-full h-full object-cover opacity-30"
                  />
                </div>

                {/* Map markers simulation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8 bg-white/90 backdrop-blur rounded-2xl shadow-xl max-w-md">
                    <span className="material-symbols-outlined text-6xl text-primary mb-4">map</span>
                    <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
                      Interactive Map
                    </h3>
                    <p className="text-on-surface-variant mb-4">
                      In production, an interactive Leaflet map will display farmer locations across India.
                      Click on markers to see farmer details and available crops.
                    </p>
                    <p className="text-sm text-primary font-medium">
                      {filteredFarmers.length} farmers in selected area
                    </p>
                  </div>
                </div>

                {/* Simulated markers */}
                {filteredFarmers.map((farmer, i) => (
                  <div
                    key={farmer.id}
                    className="absolute w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center shadow-lg transform -translate-x-1/2 -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform"
                    style={{
                      left: `${20 + (i * 10)}%`,
                      top: `${30 + (i * 8) % 40}%`
                    }}
                    title={farmer.name}
                  >
                    <span className="text-xs font-bold">{farmer.name.charAt(0)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Farmer List */}
            <div className="space-y-4">
              <h3 className="font-headline text-lg font-bold text-on-surface">
                Nearby Farmers ({filteredFarmers.length})
              </h3>

              <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2">
                {filteredFarmers.map(farmer => (
                  <div
                    key={farmer.id}
                    className="p-4 bg-surface-container-lowest rounded-xl border border-outline-variant/20 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-on-surface">{farmer.name}</h4>
                        <p className="text-xs text-on-surface-variant">{farmer.state}</p>
                      </div>
                      <div className="flex items-center gap-1 text-tertiary">
                        <span className="material-symbols-outlined text-sm icon-filled">star</span>
                        <span className="text-sm font-bold">{farmer.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-full">
                        {farmer.crop}
                      </span>
                      <Link
                        to={`/dealer/browse`}
                        className="text-primary text-sm font-semibold hover:underline"
                      >
                        View Listings →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            <div className="p-6 bg-surface-container-lowest rounded-xl text-center">
              <p className="text-3xl font-black text-primary">4,500+</p>
              <p className="text-sm text-on-surface-variant font-medium">Verified Farmers</p>
            </div>
            <div className="p-6 bg-surface-container-lowest rounded-xl text-center">
              <p className="text-3xl font-black text-tertiary">14</p>
              <p className="text-sm text-on-surface-variant font-medium">States Covered</p>
            </div>
            <div className="p-6 bg-surface-container-lowest rounded-xl text-center">
              <p className="text-3xl font-black text-on-surface">24+</p>
              <p className="text-sm text-on-surface-variant font-medium">Crop Types</p>
            </div>
            <div className="p-6 bg-surface-container-lowest rounded-xl text-center">
              <p className="text-3xl font-black text-primary">₹50Cr+</p>
              <p className="text-sm text-on-surface-variant font-medium">Total Trade Volume</p>
            </div>
          </section>
        </div>
      </main>

      <Footer />

      <style>{`
        .icon-filled {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  )
}
