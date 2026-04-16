import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'

// Auth pages
import Landing from './pages/auth/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

// Farmer pages
import FarmerDashboard from './pages/farmer/Dashboard'
import AddCrop from './pages/farmer/AddCrop'
import MyListings from './pages/farmer/MyListings'
import FarmerMarketPrices from './pages/farmer/MarketPrices'
import FarmerChat from './pages/farmer/Chat'
import FarmerProfile from './pages/farmer/Profile'

// Dealer pages
import DealerDashboard from './pages/dealer/Dashboard'
import Browse from './pages/dealer/Browse'
import CropDetail from './pages/dealer/CropDetail'
import DealerChat from './pages/dealer/Chat'
import DealerProfile from './pages/dealer/Profile'

// Shared pages
import MapPage from './pages/shared/MapPage'
import MarketPrices from './pages/shared/MarketPrices'

// Protected Route wrapper
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />
  }

  return children
}

function App() {
  const { isAuthenticated, user } = useAuthStore()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to={`/${user?.role}/dashboard`} replace />} />
      <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to={`/${user?.role}/dashboard`} replace />} />
      <Route path="/market-prices" element={<MarketPrices />} />
      <Route path="/map" element={<MapPage />} />

      {/* Farmer routes */}
      <Route
        path="/farmer/dashboard"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <FarmerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/add-crop"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <AddCrop />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/my-listings"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <MyListings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/market-prices"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <FarmerMarketPrices />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/chat"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <FarmerChat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/farmer/profile"
        element={
          <ProtectedRoute allowedRoles={['farmer']}>
            <FarmerProfile />
          </ProtectedRoute>
        }
      />

      {/* Dealer routes */}
      <Route
        path="/dealer/dashboard"
        element={
          <ProtectedRoute allowedRoles={['dealer']}>
            <DealerDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dealer/browse"
        element={
          <ProtectedRoute allowedRoles={['dealer']}>
            <Browse />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dealer/crop/:id"
        element={
          <ProtectedRoute allowedRoles={['dealer']}>
            <CropDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dealer/chat"
        element={
          <ProtectedRoute allowedRoles={['dealer']}>
            <DealerChat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dealer/profile"
        element={
          <ProtectedRoute allowedRoles={['dealer']}>
            <DealerProfile />
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
