import { create } from 'zustand'
import api from '../services/api'

export const useCropStore = create((set, get) => ({
  crops: [],
  currentCrop: null,
  myListings: [],
  pagination: null,
  isLoading: false,
  error: null,
  filters: {
    cropType: '',
    state: '',
    minQty: '',
    maxQty: '',
    minPrice: '',
    maxPrice: '',
    harvestBefore: '',
    harvestAfter: ''
  },

  // Set filters
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters }
    }))
  },

  // Clear filters
  clearFilters: () => {
    set({
      filters: {
        cropType: '',
        state: '',
        minQty: '',
        maxQty: '',
        minPrice: '',
        maxPrice: '',
        harvestBefore: '',
        harvestAfter: ''
      }
    })
  },

  // Fetch crops
  fetchCrops: async (page = 1) => {
    set({ isLoading: true, error: null })
    try {
      const filters = get().filters
      const params = new URLSearchParams()

      params.append('page', page)
      params.append('limit', 12)

      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })

      const response = await api.get(`/crops?${params.toString()}`)

      set({
        crops: response.data.data,
        pagination: response.data.pagination,
        isLoading: false
      })
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch crops',
        isLoading: false
      })
    }
  },

  // Fetch single crop
  fetchCrop: async (id) => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.get(`/crops/${id}`)
      set({ currentCrop: response.data.data, isLoading: false })
      return response.data.data
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch crop',
        isLoading: false
      })
      return null
    }
  },

  // Fetch my listings (farmer)
  fetchMyListings: async (status = '', page = 1) => {
    set({ isLoading: true, error: null })
    try {
      const params = new URLSearchParams()
      params.append('page', page)
      if (status) params.append('status', status)

      const response = await api.get(`/crops/farmer/my-listings?${params.toString()}`)

      set({
        myListings: response.data.data,
        pagination: response.data.pagination,
        isLoading: false
      })
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch listings',
        isLoading: false
      })
    }
  },

  // Create crop
  createCrop: async (formData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.post('/crops', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      set({ isLoading: false })
      return { success: true, data: response.data.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to create listing'
      set({ error: message, isLoading: false })
      return { success: false, error: message }
    }
  },

  // Update crop
  updateCrop: async (id, formData) => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.put(`/crops/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      set({ isLoading: false })
      return { success: true, data: response.data.data }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update listing'
      set({ error: message, isLoading: false })
      return { success: false, error: message }
    }
  },

  // Delete crop
  deleteCrop: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await api.delete(`/crops/${id}`)
      set((state) => ({
        myListings: state.myListings.filter((crop) => crop._id !== id),
        isLoading: false
      }))
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete listing'
      set({ error: message, isLoading: false })
      return { success: false, error: message }
    }
  },

  // Clear current crop
  clearCurrentCrop: () => set({ currentCrop: null }),

  // Clear error
  clearError: () => set({ error: null })
}))
