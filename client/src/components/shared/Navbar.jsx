import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

export default function Navbar() {
  const location = useLocation()
  const { isAuthenticated, user, logout } = useAuthStore()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm shadow-stone-200/50">
      <div className="flex justify-between items-center px-6 py-3 w-full max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black text-green-800 tracking-tighter font-headline">
            FarmDirect
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <Link
              to="/"
              className={`font-medium px-3 py-1 rounded-lg transition-colors ${
                isActive('/')
                  ? 'text-green-800 font-bold border-b-2 border-green-800'
                  : 'text-stone-600 hover:bg-stone-100/50'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/market-prices"
              className={`font-medium px-3 py-1 rounded-lg transition-colors ${
                isActive('/market-prices')
                  ? 'text-green-800 font-bold border-b-2 border-green-800'
                  : 'text-stone-600 hover:bg-stone-100/50'
              }`}
            >
              Prices
            </Link>
            <Link
              to="/map"
              className={`font-medium px-3 py-1 rounded-lg transition-colors ${
                isActive('/map')
                  ? 'text-green-800 font-bold border-b-2 border-green-800'
                  : 'text-stone-600 hover:bg-stone-100/50'
              }`}
            >
              Map
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <button className="p-2 text-green-800 hover:bg-stone-100/50 rounded-full transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined">notifications</span>
            </button>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="p-2 text-green-800 hover:bg-stone-100/50 rounded-full transition-colors active:scale-95 duration-200">
                  <span className="material-symbols-outlined">person</span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-outline-variant/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-4 border-b border-outline-variant/10">
                    <p className="font-bold text-on-surface truncate">{user?.name}</p>
                    <p className="text-xs text-outline capitalize">{user?.role}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      to={`/${user?.role}/dashboard`}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container-low rounded-lg"
                    >
                      Dashboard
                    </Link>
                    <Link
                      to={`/${user?.role}/profile`}
                      className="block px-4 py-2 text-sm text-on-surface hover:bg-surface-container-low rounded-lg"
                    >
                      Profile
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error/5 rounded-lg"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-bold text-primary hover:bg-surface-container-low rounded-lg transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-lg hover:bg-primary-container transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
