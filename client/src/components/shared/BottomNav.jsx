import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function BottomNav() {
  const location = useLocation()
  const { user } = useAuthStore()
  const role = user?.role || 'farmer'

  const isActive = (path) => location.pathname === path

  const links = role === 'farmer' ? [
    { path: '/farmer/dashboard', icon: 'dashboard', label: 'Home' },
    { path: '/dealer/browse', icon: 'storefront', label: 'Market' },
    { path: '/farmer/add-crop', icon: 'add', isMain: true },
    { path: '/farmer/chat', icon: 'chat', label: 'Chat' },
    { path: '/farmer/profile', icon: 'person', label: 'Profile' },
  ] : [
    { path: '/dealer/dashboard', icon: 'dashboard', label: 'Home' },
    { path: '/dealer/browse', icon: 'storefront', label: 'Market' },
    { path: '/dealer/browse', icon: 'add', isMain: true },
    { path: '/dealer/chat', icon: 'chat', label: 'Chat' },
    { path: '/dealer/profile', icon: 'person', label: 'Profile' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-md flex justify-around items-center py-3 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      {links.map((link, index) => (
        link.isMain ? (
          <div key={index} className="relative -mt-8">
            <Link
              to={link.path}
              className="w-14 h-14 rounded-full bg-tertiary text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-3xl">{link.icon}</span>
            </Link>
          </div>
        ) : (
          <Link
            key={link.path}
            to={link.path}
            className={`flex flex-col items-center gap-1 ${
              isActive(link.path) ? 'text-green-800' : 'text-stone-400'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive(link.path) ? 'icon-filled' : ''}`}>
              {link.icon}
            </span>
            <span className="text-[10px] font-bold">{link.label}</span>
          </Link>
        )
      ))}
    </nav>
  )
}
