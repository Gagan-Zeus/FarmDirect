import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const CROP_TYPES = [
  'Tomato', 'Potato', 'Onion', 'Wheat', 'Rice', 'Mustard',
  'Garlic', 'Ginger', 'Turmeric', 'Green Chilli', 'Cauliflower',
  'Cabbage', 'Carrot', 'Lady Finger', 'Brinjal', 'Capsicum',
  'Cucumber', 'Pumpkin', 'Bottle Gourd', 'Bitter Gourd', 'Spinach',
  'Coriander', 'Mint', 'Banana'
]

const QUALITY_TAGS = ['A+ Grade', 'Organic', 'Lab Tested', 'Non-GMO', 'Export Quality']

export default function AddCrop() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedTags, setSelectedTags] = useState([])
  const [photos, setPhotos] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm()

  const totalSteps = 4
  const progressPercent = (step / totalSteps) * 100

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const handlePhotoUpload = (e) => {
    const files = Array.from(e.target.files)
    const newPhotos = files.map(file => ({
      file,
      preview: URL.createObjectURL(file)
    }))
    setPhotos(prev => [...prev, ...newPhotos].slice(0, 5))
  }

  const removePhoto = (index) => {
    setPhotos(prev => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      // Mock submission
      await new Promise(resolve => setTimeout(resolve, 1500))
      toast.success('Crop listing created successfully!')
      navigate('/farmer/my-listings')
    } catch (error) {
      toast.error('Failed to create listing')
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps))
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1))

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="farmer" />

      <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
        <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12">
          {/* Header */}
          <header className="mb-10 space-y-2">
            <h1 className="font-headline text-4xl md:text-5xl font-black text-on-surface tracking-tight">
              Post New Crop
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl">
              Create a high-quality listing to attract premium buyers. Your harvest deserves the best visibility.
            </p>
          </header>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="font-label text-sm font-bold text-primary uppercase tracking-widest">
                Step {step} of {totalSteps}: {
                  step === 1 ? 'Crop Type' :
                  step === 2 ? 'Listing Details' :
                  step === 3 ? 'Quality & Photos' :
                  'Review & Submit'
                }
              </span>
              <span className="font-label text-sm font-bold text-on-surface-variant">
                {Math.round(progressPercent)}% Complete
              </span>
            </div>
            <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
            {/* Step 1: Crop Type */}
            {step === 1 && (
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2 bg-primary-fixed rounded-lg text-primary">
                    <span className="material-symbols-outlined">eco</span>
                  </span>
                  <h2 className="font-headline text-xl font-bold text-on-surface">Select Crop Type</h2>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {CROP_TYPES.map((crop) => (
                    <label
                      key={crop}
                      className="relative cursor-pointer"
                    >
                      <input
                        type="radio"
                        {...register('cropType', { required: 'Please select a crop type' })}
                        value={crop}
                        className="peer sr-only"
                      />
                      <div className="p-4 rounded-xl border-2 border-outline-variant/20 bg-surface-container-low text-center font-semibold text-on-surface-variant peer-checked:border-primary peer-checked:bg-primary-fixed peer-checked:text-primary transition-all hover:bg-surface-container">
                        {crop}
                      </div>
                    </label>
                  ))}
                </div>
                {errors.cropType && (
                  <p className="text-error text-sm mt-4">{errors.cropType.message}</p>
                )}
              </section>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="p-2 bg-primary-fixed rounded-lg text-primary">
                        <span className="material-symbols-outlined">eco</span>
                      </span>
                      <h2 className="font-headline text-xl font-bold text-on-surface">Basic Information</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                          Quantity
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          {...register('quantity', { required: 'Quantity is required', min: 1 })}
                          className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                          placeholder="0.00"
                        />
                        {errors.quantity && (
                          <p className="text-error text-xs px-1">{errors.quantity.message}</p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                          Unit
                        </label>
                        <select
                          {...register('unit', { required: true })}
                          className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                        >
                          <option value="kg">Kilograms (kg)</option>
                          <option value="quintal">Quintals</option>
                          <option value="tonne">Tonnes</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Expected Price (per unit)
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-4 text-on-surface-variant font-bold">₹</span>
                        <input
                          type="number"
                          {...register('price', { required: 'Price is required', min: 1 })}
                          className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 pl-8 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                          placeholder="Enter amount"
                        />
                      </div>
                      {errors.price && (
                        <p className="text-error text-xs px-1">{errors.price.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Minimum Order Quantity (Optional)
                      </label>
                      <input
                        type="number"
                        {...register('minOrder')}
                        className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                        placeholder="No minimum"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="p-2 bg-tertiary-fixed rounded-lg text-tertiary">
                        <span className="material-symbols-outlined">location_on</span>
                      </span>
                      <h2 className="font-headline text-xl font-bold text-on-surface">Origin & Logistics</h2>
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Farm Location
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          {...register('location', { required: 'Location is required' })}
                          className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                          placeholder="Enter your farm location"
                        />
                        <button
                          type="button"
                          className="absolute right-4 top-4 text-primary font-bold text-sm flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-base">my_location</span>
                          <span>Detect</span>
                        </button>
                      </div>
                      {errors.location && (
                        <p className="text-error text-xs px-1">{errors.location.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Estimated Harvest Date
                      </label>
                      <input
                        type="date"
                        {...register('harvestDate')}
                        className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium"
                      />
                    </div>

                    <div className="p-4 bg-surface-container-low rounded-lg flex gap-4 items-start">
                      <span className="material-symbols-outlined text-tertiary mt-1">info</span>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        Early listing helps in finding buyers before the harvest, ensuring faster liquidation of your stock.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Step 3: Quality & Photos */}
            {step === 3 && (
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <span className="p-2 bg-secondary-fixed rounded-lg text-secondary">
                        <span className="material-symbols-outlined">verified</span>
                      </span>
                      <h2 className="font-headline text-xl font-bold text-on-surface">Quality & Verification</h2>
                    </div>

                    <div className="space-y-2">
                      <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                        Quality Notes & Certification
                      </label>
                      <textarea
                        {...register('description')}
                        rows={5}
                        className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/20 rounded-t-lg p-4 focus:ring-0 focus:border-primary transition-all text-on-surface font-medium resize-none"
                        placeholder="Mention variety name, moisture content, organic certificates, or any special characteristics..."
                      />
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {QUALITY_TAGS.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-widest border transition-all ${
                            selectedTags.includes(tag)
                              ? 'bg-tertiary text-white border-tertiary'
                              : 'bg-tertiary/10 text-on-tertiary-fixed-variant border-tertiary/20'
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="font-label text-sm font-bold text-on-surface-variant px-1">
                      Upload Crop Photos
                    </label>

                    <label className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center gap-4 bg-surface-container-low/50 hover:bg-surface-container-low transition-colors group cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm text-primary group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-3xl">add_a_photo</span>
                      </div>
                      <div className="text-center">
                        <p className="font-headline font-bold text-on-surface">Add High-Quality Images</p>
                        <p className="text-sm text-on-surface-variant">Min. 3 photos (Bulk, Close-up, Hand-held)</p>
                      </div>
                    </label>

                    <div className="grid grid-cols-5 gap-3">
                      {photos.map((photo, i) => (
                        <div key={i} className="aspect-square bg-surface-container rounded-lg relative overflow-hidden group">
                          <img src={photo.preview} alt="" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removePhoto(i)}
                            className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <span className="material-symbols-outlined text-sm">close</span>
                          </button>
                        </div>
                      ))}
                      {Array.from({ length: Math.max(0, 5 - photos.length) }).map((_, i) => (
                        <div
                          key={`empty-${i}`}
                          className="aspect-square bg-surface-container-highest rounded-lg flex items-center justify-center border-2 border-dashed border-outline-variant/40"
                        >
                          <span className="material-symbols-outlined text-outline">add</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Step 4: Review */}
            {step === 4 && (
              <section className="bg-surface-container-lowest p-8 rounded-xl shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <span className="p-2 bg-primary-fixed rounded-lg text-primary">
                    <span className="material-symbols-outlined">checklist</span>
                  </span>
                  <h2 className="font-headline text-xl font-bold text-on-surface">Review Your Listing</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Crop Type</p>
                      <p className="text-lg font-bold text-on-surface">{watch('cropType') || 'Not selected'}</p>
                    </div>
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Quantity</p>
                      <p className="text-lg font-bold text-on-surface">{watch('quantity') || 0} {watch('unit') || 'kg'}</p>
                    </div>
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Price</p>
                      <p className="text-lg font-bold text-primary">₹{watch('price') || 0} / {watch('unit') || 'kg'}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-lg font-bold text-on-surface">{watch('location') || 'Not specified'}</p>
                    </div>
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Quality Tags</p>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedTags.length > 0 ? selectedTags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-tertiary/10 text-tertiary text-xs font-bold rounded-full">
                            {tag}
                          </span>
                        )) : <span className="text-stone-500">No tags selected</span>}
                      </div>
                    </div>
                    <div className="p-4 bg-surface-container-low rounded-lg">
                      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-1">Photos</p>
                      <p className="text-lg font-bold text-on-surface">{photos.length} uploaded</p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="text-on-surface-variant font-bold flex items-center gap-2 hover:text-on-surface transition-colors"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  <span>Back to {
                    step === 2 ? 'Crop Type' :
                    step === 3 ? 'Listing Details' :
                    'Quality & Photos'
                  }</span>
                </button>
              ) : (
                <div />
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary-container text-white px-12 py-5 rounded-xl font-headline font-bold text-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:translate-y-[-2px] active:scale-95 transition-all"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary-container text-white px-12 py-5 rounded-xl font-headline font-bold text-xl shadow-lg shadow-primary/20 hover:shadow-xl hover:translate-y-[-2px] active:scale-95 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Submit Listing'}
                </button>
              )}
            </div>
          </form>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
