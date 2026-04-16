import { useState } from 'react'
import { Link } from 'react-router-dom'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const MOCK_LISTINGS = [
  {
    id: 1,
    name: 'Hybrid Red Tomatoes',
    quantity: 500,
    unit: 'kg',
    pricePerUnit: 40,
    status: 'active',
    views: 234,
    inquiries: 12,
    listedDate: '2024-10-12',
    image: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Jyoti Potatoes (A-Grade)',
    quantity: 1200,
    unit: 'kg',
    pricePerUnit: 22,
    status: 'sold_out',
    views: 567,
    inquiries: 28,
    listedDate: '2024-10-05',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82ber59?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    name: 'White Desi Garlic',
    quantity: 200,
    unit: 'kg',
    pricePerUnit: 110,
    status: 'pending',
    views: 45,
    inquiries: 3,
    listedDate: '2024-10-23',
    image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 4,
    name: 'Premium Basmati Rice',
    quantity: 2000,
    unit: 'kg',
    pricePerUnit: 85,
    status: 'active',
    views: 890,
    inquiries: 45,
    listedDate: '2024-10-01',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&auto=format&fit=crop&q=60'
  },
  {
    id: 5,
    name: 'Yellow Mustard Seeds',
    quantity: 500,
    unit: 'kg',
    pricePerUnit: 95,
    status: 'active',
    views: 156,
    inquiries: 8,
    listedDate: '2024-10-15',
    image: 'https://images.unsplash.com/photo-1599909533165-0e635f5a2c76?w=400&auto=format&fit=crop&q=60'
  }
]

export default function MyListings() {
  const [filter, setFilter] = useState('all')
  const [listings, setListings] = useState(MOCK_LISTINGS)

  const filteredListings = filter === 'all'
    ? listings
    : listings.filter(l => l.status === filter)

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
      case 'pending': return 'Pending'
      default: return status
    }
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const totalStats = {
    active: listings.filter(l => l.status === 'active').length,
    pending: listings.filter(l => l.status === 'pending').length,
    soldOut: listings.filter(l => l.status === 'sold_out').length,
    totalViews: listings.reduce((acc, l) => acc + l.views, 0),
    totalInquiries: listings.reduce((acc, l) => acc + l.inquiries, 0)
  }

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="farmer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
          {/* Header */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight">
                My Listings
              </h1>
              <p className="text-on-surface-variant text-lg mt-2">
                Manage all your crop listings in one place
              </p>
            </div>
            <Link
              to="/farmer/add-crop"
              className="px-6 py-3 bg-gradient-to-r from-primary to-primary-container text-white rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:shadow-xl active:scale-95 transition-all"
            >
              <span className="material-symbols-outlined">add_circle</span>
              Add New Listing
            </Link>
          </header>

          {/* Stats Cards */}
          <section className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
            <div className="p-4 bg-surface-container-lowest rounded-xl border-l-4 border-primary">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Active</p>
              <p className="text-2xl font-black text-on-surface mt-1">{totalStats.active}</p>
            </div>
            <div className="p-4 bg-surface-container-lowest rounded-xl border-l-4 border-tertiary">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Pending</p>
              <p className="text-2xl font-black text-on-surface mt-1">{totalStats.pending}</p>
            </div>
            <div className="p-4 bg-surface-container-lowest rounded-xl border-l-4 border-stone-400">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Sold Out</p>
              <p className="text-2xl font-black text-on-surface mt-1">{totalStats.soldOut}</p>
            </div>
            <div className="p-4 bg-surface-container-lowest rounded-xl border-l-4 border-blue-500">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Total Views</p>
              <p className="text-2xl font-black text-on-surface mt-1">{totalStats.totalViews}</p>
            </div>
            <div className="p-4 bg-surface-container-lowest rounded-xl border-l-4 border-green-500">
              <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">Inquiries</p>
              <p className="text-2xl font-black text-on-surface mt-1">{totalStats.totalInquiries}</p>
            </div>
          </section>

          {/* Filters */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { value: 'all', label: 'All Listings' },
              { value: 'active', label: 'Active' },
              { value: 'pending', label: 'Pending' },
              { value: 'sold_out', label: 'Sold Out' }
            ].map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  filter === f.value
                    ? 'bg-primary text-white'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredListings.map((listing) => (
              <div
                key={listing.id}
                className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={listing.image}
                    alt={listing.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className={`absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${getStatusStyle(listing.status)}`}>
                    {getStatusLabel(listing.status)}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-headline text-lg font-bold text-on-surface mb-2">
                    {listing.name}
                  </h3>

                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-xs text-stone-500">Quantity</p>
                      <p className="font-bold text-on-surface">{listing.quantity} {listing.unit}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-stone-500">Price</p>
                      <p className="font-bold text-primary">₹{listing.pricePerUnit}/{listing.unit}</p>
                    </div>
                  </div>

                  <div className="flex gap-4 mb-4 text-sm">
                    <div className="flex items-center gap-1 text-stone-500">
                      <span className="material-symbols-outlined text-base">visibility</span>
                      {listing.views} views
                    </div>
                    <div className="flex items-center gap-1 text-stone-500">
                      <span className="material-symbols-outlined text-base">chat</span>
                      {listing.inquiries} inquiries
                    </div>
                  </div>

                  <p className="text-xs text-stone-400 mb-4">
                    Listed on {formatDate(listing.listedDate)}
                  </p>

                  <div className="flex gap-2">
                    <button className="flex-1 py-2 bg-surface-container-high text-on-surface font-semibold rounded-lg text-sm hover:bg-surface-container-highest transition-colors">
                      Edit
                    </button>
                    <button className="flex-1 py-2 bg-primary/10 text-primary font-semibold rounded-lg text-sm hover:bg-primary/20 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredListings.length === 0 && (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-stone-300 mb-4">inventory_2</span>
              <p className="text-xl font-bold text-stone-500">No listings found</p>
              <p className="text-stone-400 mt-2">Try changing your filter or add a new listing</p>
            </div>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
