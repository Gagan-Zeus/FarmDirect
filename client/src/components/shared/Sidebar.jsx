import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function Sidebar({ role = 'farmer' }) {
  const location = useLocation()
  const { user, logout } = useAuthStore()

  const isActive = (path) => location.pathname === path

  const farmerLinks = [
    { path: '/farmer/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/farmer/my-listings', icon: 'inventory_2', label: 'My Listings' },
    { path: '/dealer/browse', icon: 'storefront', label: 'Marketplace' },
    { path: '/farmer/chat', icon: 'chat', label: 'Chat', badge: 3 },
    { path: '/farmer/profile', icon: 'person', label: 'Profile' },
    { path: '/farmer/market-prices', icon: 'trending_up', label: 'Market Prices' },
  ]

  const dealerLinks = [
    { path: '/dealer/dashboard', icon: 'dashboard', label: 'Dashboard' },
    { path: '/dealer/browse', icon: 'storefront', label: 'Marketplace' },
    { path: '/dealer/chat', icon: 'chat', label: 'Chat', badge: 2 },
    { path: '/dealer/profile', icon: 'person', label: 'Profile' },
  ]

  const links = role === 'farmer' ? farmerLinks : dealerLinks

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-stone-50 flex flex-col p-4 gap-2 z-40 hidden md:flex">
      {/* Logo & User */}
      <div className="mb-8 px-2">
        <h1 className="text-xl font-bold text-green-800 font-headline tracking-tighter">
          Kisan Sahayak
        </h1>
        <div className="mt-4 flex items-center gap-3 p-2 bg-white rounded-xl shadow-sm border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed font-bold overflow-hidden">
            {user?.profilePhoto ? (
              <img src={user.profilePhoto} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              user?.name?.charAt(0)?.toUpperCase()
            )}
          </div>
          <div>
            <p className="text-sm font-semibold font-body leading-none">{user?.name}</p>
            <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
              {user?.isVerified && (
                <span className="material-symbols-outlined text-[10px] text-tertiary icon-filled">
                  verified
                </span>
              )}
              {role === 'farmer' ? 'Verified Farmer' : 'Verified Dealer'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold transition-all hover:translate-x-1 duration-300 relative ${
              isActive(link.path)
                ? 'bg-green-100 text-green-800'
                : 'text-stone-500 hover:text-green-700 hover:bg-stone-200'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive(link.path) ? 'icon-filled' : ''}`}>
              {link.icon}
            </span>
            <span>{link.label}</span>
            {link.badge && (
              <span className="absolute right-4 w-5 h-5 bg-tertiary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {link.badge}
              </span>
            )}
          </Link>
        ))}
      </nav>

      {/* Post New Crop Button */}
      {role === 'farmer' && (
        <div className="mt-auto p-2">
          <Link
            to="/farmer/add-crop"
            className="w-full py-4 px-4 bg-gradient-to-r from-primary to-primary-container text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95 duration-200"
          >
            <span className="material-symbols-outlined">add_circle</span>
            Post New Crop
          </Link>
        </div>
      )}
    </aside>
  )
}
