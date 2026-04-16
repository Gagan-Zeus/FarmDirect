import { create } from 'zustand'
import api from '../services/api'
import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const useChatStore = create((set, get) => ({
  socket: null,
  conversations: [],
  currentConversation: null,
  messages: [],
  isLoading: false,
  error: null,
  isTyping: false,
  typingUser: null,

  // Connect to socket
  connectSocket: (token) => {
    const socket = io(SOCKET_URL, {
      auth: { token }
    })

    socket.on('connect', () => {
      console.log('Socket connected')
    })

    socket.on('new_message', (message) => {
      const currentConversation = get().currentConversation
      if (currentConversation && message.conversationId === currentConversation._id) {
        set((state) => ({
          messages: [...state.messages, message]
        }))
      }
    })

    socket.on('message_notification', ({ conversationId, message }) => {
      // Update conversation list with new message
      set((state) => ({
        conversations: state.conversations.map((conv) =>
          conv._id === conversationId
            ? {
                ...conv,
                lastMessage: {
                  content: message.content,
                  senderId: message.senderId._id,
                  timestamp: message.createdAt
                },
                unreadCount: (conv.unreadCount || 0) + 1
              }
            : conv
        )
      }))
    })

    socket.on('user_typing', ({ userId, conversationId }) => {
      const currentConversation = get().currentConversation
      if (currentConversation && conversationId === currentConversation._id) {
        set({ isTyping: true, typingUser: userId })
      }
    })

    socket.on('user_stopped_typing', ({ userId, conversationId }) => {
      const currentConversation = get().currentConversation
      if (currentConversation && conversationId === currentConversation._id) {
        set({ isTyping: false, typingUser: null })
      }
    })

    socket.on('messages_read', ({ userId, conversationId }) => {
      // Mark messages as read
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg.senderId._id !== userId ? { ...msg, read: true } : msg
        )
      }))
    })

    socket.on('disconnect', () => {
      console.log('Socket disconnected')
    })

    set({ socket })
  },

  // Disconnect socket
  disconnectSocket: () => {
    const socket = get().socket
    if (socket) {
      socket.disconnect()
      set({ socket: null })
    }
  },

  // Fetch conversations
  fetchConversations: async () => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.get('/messages/conversations')
      set({ conversations: response.data.data, isLoading: false })
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch conversations',
        isLoading: false
      })
    }
  },

  // Fetch messages
  fetchMessages: async (conversationId) => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.get(`/messages/${conversationId}`)
      set({
        messages: response.data.data,
        isLoading: false
      })

      // Join conversation room
      const socket = get().socket
      if (socket) {
        socket.emit('join_conversation', conversationId)
        socket.emit('mark_read', conversationId)
      }
    } catch (error) {
      set({
        error: error.response?.data?.message || 'Failed to fetch messages',
        isLoading: false
      })
    }
  },

  // Set current conversation
  setCurrentConversation: (conversation) => {
    const prevConversation = get().currentConversation
    const socket = get().socket

    // Leave previous conversation room
    if (prevConversation && socket) {
      socket.emit('leave_conversation', prevConversation._id)
    }

    set({ currentConversation: conversation, messages: [] })

    // Fetch messages for new conversation
    if (conversation) {
      get().fetchMessages(conversation._id)
    }
  },

  // Send message
  sendMessage: async (content, messageType = 'text', offerDetails = null) => {
    const socket = get().socket
    const currentConversation = get().currentConversation

    if (!socket || !currentConversation) return

    socket.emit('send_message', {
      conversationId: currentConversation._id,
      content,
      messageType,
      offerDetails
    })
  },

  // Start typing
  startTyping: () => {
    const socket = get().socket
    const currentConversation = get().currentConversation

    if (socket && currentConversation) {
      socket.emit('typing_start', currentConversation._id)
    }
  },

  // Stop typing
  stopTyping: () => {
    const socket = get().socket
    const currentConversation = get().currentConversation

    if (socket && currentConversation) {
      socket.emit('typing_stop', currentConversation._id)
    }
  },

  // Start new conversation
  startConversation: async (participantId, cropId, initialMessage) => {
    set({ isLoading: true, error: null })
    try {
      const response = await api.post('/messages/start', {
        participantId,
        cropId,
        initialMessage
      })

      const conversation = response.data.data

      set((state) => ({
        conversations: [conversation, ...state.conversations],
        currentConversation: conversation,
        isLoading: false
      }))

      return { success: true, conversation }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to start conversation'
      set({ error: message, isLoading: false })
      return { success: false, error: message }
    }
  },

  // Clear current conversation
  clearCurrentConversation: () => {
    const prevConversation = get().currentConversation
    const socket = get().socket

    if (prevConversation && socket) {
      socket.emit('leave_conversation', prevConversation._id)
    }

    set({ currentConversation: null, messages: [] })
  },

  // Clear error
  clearError: () => set({ error: null })
}))
