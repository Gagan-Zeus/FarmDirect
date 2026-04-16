import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useAuthStore } from '../../store/authStore'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Bihar', 'Gujarat', 'Haryana', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'
]

export default function Register() {
  const navigate = useNavigate()
  const { register: registerUser, isLoading } = useAuthStore()
  const [role, setRole] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [step, setStep] = useState(1)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm()

  const password = watch('password')

  const onSubmit = async (data) => {
    const userData = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role,
      location: {
        state: data.state,
        district: data.district,
        address: data.address
      }
    }

    if (role === 'farmer') {
      userData.panNumber = data.panNumber
    } else {
      userData.gstNumber = data.gstNumber
      userData.businessType = data.businessType
      userData.hasTransport = data.hasTransport
    }

    const result = await registerUser(userData)

    if (result.success) {
      toast.success('Registration successful! Please verify your email.')
      navigate(`/${result.user.role}/dashboard`)
    } else {
      toast.error(result.error)
    }
  }

  // Step 1: Role Selection
  if (!role) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg text-center">
          <Link to="/" className="text-2xl font-black text-green-800 tracking-tighter font-headline mb-8 block">
            FarmDirect
          </Link>

          <h1 className="font-headline text-4xl font-black text-on-surface mb-4">
            Join FarmDirect
          </h1>
          <p className="text-on-surface-variant mb-12">I am a...</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Farmer Option */}
            <button
              onClick={() => setRole('farmer')}
              className="group p-8 bg-surface-container-lowest rounded-2xl border-2 border-transparent hover:border-primary transition-all shadow-sm hover:shadow-lg"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-4xl">agriculture</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-on-surface mb-2">
                Farmer
              </h3>
              <p className="text-on-surface-variant text-sm">
                Sell your crops directly to buyers and get the best prices for your harvest.
              </p>
            </button>

            {/* Dealer Option */}
            <button
              onClick={() => setRole('dealer')}
              className="group p-8 bg-surface-container-lowest rounded-2xl border-2 border-transparent hover:border-tertiary transition-all shadow-sm hover:shadow-lg"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-tertiary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-tertiary text-4xl">store</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-on-surface mb-2">
                Dealer
              </h3>
              <p className="text-on-surface-variant text-sm">
                Source fresh produce directly from verified farmers across India.
              </p>
            </button>
          </div>

          <p className="mt-12 text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-lg">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="text-2xl font-black text-green-800 tracking-tighter font-headline">
              FarmDirect
            </Link>
            <button
              onClick={() => setRole(null)}
              className="text-sm text-primary font-semibold flex items-center gap-1 hover:underline"
            >
              <span className="material-symbols-outlined text-sm">arrow_back</span>
              Change Role
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              role === 'farmer' ? 'bg-primary-fixed text-primary' : 'bg-tertiary-fixed text-tertiary'
            }`}>
              <span className="material-symbols-outlined">
                {role === 'farmer' ? 'agriculture' : 'store'}
              </span>
            </div>
            <div>
              <h1 className="font-headline text-2xl font-black text-on-surface">
                Register as {role === 'farmer' ? 'Farmer' : 'Dealer'}
              </h1>
              <p className="text-sm text-on-surface-variant">
                Step {step} of 2: {step === 1 ? 'Basic Information' : 'Verification Details'}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden mb-8">
            <div
              className={`h-full rounded-full transition-all ${
                role === 'farmer' ? 'bg-primary' : 'bg-tertiary'
              }`}
              style={{ width: step === 1 ? '50%' : '100%' }}
            />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {step === 1 && (
              <>
                {/* Name */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="input-field"
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="text-error text-xs px-1">{errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="input-field"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="text-error text-xs px-1">{errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    {...register('phone', {
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[6-9]\d{9}$/,
                        message: 'Enter a valid 10-digit Indian mobile number'
                      }
                    })}
                    className="input-field"
                    placeholder="9876543210"
                  />
                  {errors.phone && (
                    <p className="text-error text-xs px-1">{errors.phone.message}</p>
                  )}
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      {...register('password', {
                        required: 'Password is required',
                        minLength: {
                          value: 6,
                          message: 'Password must be at least 6 characters'
                        }
                      })}
                      className="input-field pr-12"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-4 text-outline hover:text-on-surface"
                    >
                      <span className="material-symbols-outlined">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-error text-xs px-1">{errors.password.message}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
                >
                  Continue
                </button>
              </>
            )}

            {step === 2 && (
              <>
                {/* State */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    State
                  </label>
                  <select
                    {...register('state', { required: 'State is required' })}
                    className="input-field"
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="text-error text-xs px-1">{errors.state.message}</p>
                  )}
                </div>

                {/* District */}
                <div className="space-y-2">
                  <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                    District
                  </label>
                  <input
                    type="text"
                    {...register('district')}
                    className="input-field"
                    placeholder="Enter your district"
                  />
                </div>

                {/* Role-specific fields */}
                {role === 'farmer' ? (
                  <div className="space-y-2">
                    <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                      PAN Number (Optional)
                    </label>
                    <input
                      type="text"
                      {...register('panNumber', {
                        pattern: {
                          value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                          message: 'Enter a valid PAN number'
                        }
                      })}
                      className="input-field uppercase"
                      placeholder="ABCDE1234F"
                    />
                    {errors.panNumber && (
                      <p className="text-error text-xs px-1">{errors.panNumber.message}</p>
                    )}
                  </div>
                ) : (
                  <>
                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        GST Number (Optional)
                      </label>
                      <input
                        type="text"
                        {...register('gstNumber')}
                        className="input-field uppercase"
                        placeholder="22AAAAA0000A1Z5"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Business Type
                      </label>
                      <select
                        {...register('businessType')}
                        className="input-field"
                      >
                        <option value="">Select Business Type</option>
                        <option value="local_dealer">Local Dealer</option>
                        <option value="exporter">Exporter</option>
                        <option value="company_supplier">Company Supplier</option>
                      </select>
                    </div>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        {...register('hasTransport')}
                        className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-medium text-on-surface">
                        I have transport facilities
                      </span>
                    </label>
                  </>
                )}

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-surface-container-high text-on-surface font-bold rounded-xl text-lg hover:bg-surface-container-highest transition-all"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 py-4 bg-gradient-to-r from-primary to-primary-container text-white font-bold rounded-xl text-lg shadow-lg shadow-primary/20 active:scale-[0.98] transition-all disabled:opacity-50"
                  >
                    {isLoading ? 'Creating...' : 'Register'}
                  </button>
                </div>
              </>
            )}
          </form>

          <p className="mt-8 text-center text-on-surface-variant">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-bold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>

      {/* Right Side - Image */}
      <div className="hidden lg:block w-1/3 relative">
        <div className={`absolute inset-0 ${
          role === 'farmer'
            ? 'bg-gradient-to-br from-primary/90 to-primary-container/90'
            : 'bg-gradient-to-br from-tertiary/90 to-tertiary-container/90'
        }`} />
        <img
          src={role === 'farmer'
            ? 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=60'
            : 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=60'
          }
          alt={role}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
