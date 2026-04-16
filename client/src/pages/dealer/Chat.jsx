import { useState, useEffect, useRef } from 'react'
import { useAuthStore } from '../../store/authStore'
import Sidebar from '../../components/shared/Sidebar'
import BottomNav from '../../components/shared/BottomNav'

const MOCK_CONVERSATIONS = [
  {
    id: 1,
    participant: {
      name: 'Ramesh Kumar',
      role: 'farmer',
      isVerified: true
    },
    crop: 'Hybrid Red Tomatoes',
    lastMessage: 'Yes, we can deliver by Thursday if you confirm today.',
    timestamp: '10:45 AM',
    unread: 1
  },
  {
    id: 2,
    participant: {
      name: 'Sunita Devi',
      role: 'farmer',
      isVerified: true
    },
    crop: 'Red Nasik Onion',
    lastMessage: 'The quality certificate is attached. Please review.',
    timestamp: 'Yesterday',
    unread: 0
  },
  {
    id: 3,
    participant: {
      name: 'Vikram Singh',
      role: 'farmer',
      isVerified: true
    },
    crop: 'Sharbati Wheat',
    lastMessage: 'Thank you for the order. Payment received.',
    timestamp: '2 days ago',
    unread: 0
  }
]

const MOCK_MESSAGES = [
  {
    id: 1,
    senderId: 'farmer1',
    content: 'Namaste ji! Thank you for your interest in my tomatoes. The current lot is from this week\'s harvest.',
    timestamp: '10:30 AM',
    type: 'text'
  },
  {
    id: 2,
    senderId: 'me',
    content: 'Namaste! The quality looks good. Can you provide any discount for bulk order of 40 quintals?',
    timestamp: '10:35 AM',
    type: 'text'
  },
  {
    id: 3,
    senderId: 'me',
    type: 'offer',
    offer: {
      price: 2200,
      unit: 'quintal',
      quantity: 40
    },
    timestamp: '10:38 AM'
  },
  {
    id: 4,
    senderId: 'farmer1',
    content: 'For 40 quintals, I can do ₹2,300 per quintal. This is my best price for bulk.',
    timestamp: '10:42 AM',
    type: 'text'
  },
  {
    id: 5,
    senderId: 'farmer1',
    content: 'Yes, we can deliver by Thursday if you confirm today.',
    timestamp: '10:45 AM',
    type: 'text'
  }
]

export default function DealerChat() {
  const { user } = useAuthStore()
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS)
  const [selectedConvo, setSelectedConvo] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [showOfferModal, setShowOfferModal] = useState(false)
  const [offerPrice, setOfferPrice] = useState('')
  const [offerQuantity, setOfferQuantity] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (selectedConvo) {
      setMessages(MOCK_MESSAGES)
    }
  }, [selectedConvo])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const msg = {
      id: Date.now(),
      senderId: 'me',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      type: 'text'
    }
    setMessages(prev => [...prev, msg])
    setNewMessage('')
  }

  const sendOffer = () => {
    if (!offerPrice || !offerQuantity) return

    const msg = {
      id: Date.now(),
      senderId: 'me',
      type: 'offer',
      offer: {
        price: parseInt(offerPrice),
        unit: 'quintal',
        quantity: parseInt(offerQuantity)
      },
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
    setMessages(prev => [...prev, msg])
    setShowOfferModal(false)
    setOfferPrice('')
    setOfferQuantity('')
  }

  return (
    <div className="bg-background min-h-screen">
      <Sidebar role="dealer" />

      <main className="md:ml-64 h-screen flex flex-col pb-20 md:pb-0">
        <div className="flex flex-1 overflow-hidden">
          {/* Conversations List */}
          <div className={`w-full md:w-80 bg-surface-container-low border-r border-outline-variant/10 flex flex-col ${selectedConvo ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-outline-variant/10">
              <h2 className="font-headline text-xl font-bold text-on-surface">Messages</h2>
              <p className="text-sm text-on-surface-variant mt-1">
                {conversations.filter(c => c.unread > 0).length} unread conversations
              </p>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.map((convo) => (
                <button
                  key={convo.id}
                  onClick={() => setSelectedConvo(convo)}
                  className={`w-full p-4 flex gap-3 hover:bg-surface-container transition-colors border-b border-outline-variant/5 ${
                    selectedConvo?.id === convo.id ? 'bg-surface-container' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed font-bold flex-shrink-0">
                    {convo.participant.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-on-surface truncate flex items-center gap-1">
                        {convo.participant.name}
                        {convo.participant.isVerified && (
                          <span className="material-symbols-outlined text-tertiary text-xs icon-filled">verified</span>
                        )}
                      </h3>
                      <span className="text-xs text-stone-500">{convo.timestamp}</span>
                    </div>
                    <p className="text-xs text-primary font-medium">{convo.crop}</p>
                    <p className="text-sm text-on-surface-variant truncate mt-1">
                      {convo.lastMessage}
                    </p>
                  </div>
                  {convo.unread > 0 && (
                    <span className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {convo.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          {selectedConvo ? (
            <div className="flex-1 flex flex-col">
              {/* Chat Header */}
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant/10 flex items-center gap-4">
                <button
                  onClick={() => setSelectedConvo(null)}
                  className="md:hidden material-symbols-outlined text-on-surface"
                >
                  arrow_back
                </button>
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed font-bold">
                  {selectedConvo.participant.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-on-surface flex items-center gap-2">
                    {selectedConvo.participant.name}
                    {selectedConvo.participant.isVerified && (
                      <span className="material-symbols-outlined text-tertiary text-sm icon-filled">verified</span>
                    )}
                  </h3>
                  <p className="text-xs text-primary">{selectedConvo.crop}</p>
                </div>
                <button className="p-2 hover:bg-surface-container rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-on-surface-variant">more_vert</span>
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.type === 'offer' ? (
                      <div className={`max-w-sm p-4 rounded-2xl ${
                        msg.senderId === 'me'
                          ? 'bg-tertiary-fixed'
                          : 'bg-primary-fixed'
                      }`}>
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                            {msg.senderId === 'me' ? 'Your Quote' : 'Counter Offer'}
                          </span>
                          <span className="material-symbols-outlined text-tertiary icon-filled">gavel</span>
                        </div>
                        <p className="text-2xl font-black text-on-surface">₹{msg.offer.price} / {msg.offer.unit}</p>
                        <p className="text-sm opacity-80 mt-1">Quantity: {msg.offer.quantity} {msg.offer.unit}</p>
                        <p className="text-sm font-bold mt-2">
                          Total: ₹{(msg.offer.price * msg.offer.quantity).toLocaleString('en-IN')}
                        </p>
                        {msg.senderId !== 'me' && (
                          <div className="flex gap-2 mt-4">
                            <button className="flex-1 py-2 bg-white/40 text-on-surface font-bold rounded-lg text-sm">
                              Counter
                            </button>
                            <button className="flex-1 py-2 bg-primary text-white font-bold rounded-lg text-sm">
                              Accept
                            </button>
                          </div>
                        )}
                        <p className="text-[10px] opacity-60 mt-2">{msg.timestamp}</p>
                      </div>
                    ) : (
                      <div className={`max-w-[80%] p-4 rounded-2xl ${
                        msg.senderId === 'me'
                          ? 'bg-tertiary text-white rounded-tr-none'
                          : 'bg-surface-container-lowest text-on-surface rounded-tl-none border border-outline-variant/10'
                      }`}>
                        <p className="leading-relaxed">{msg.content}</p>
                        <p className={`text-[10px] mt-2 ${msg.senderId === 'me' ? 'text-white/60' : 'text-stone-400'}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="px-6 py-4 bg-white border-t border-outline-variant/10">
                <div className="flex items-end gap-3">
                  <button
                    onClick={() => setShowOfferModal(true)}
                    className="p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition-colors"
                  >
                    <span className="material-symbols-outlined">gavel</span>
                  </button>
                  <div className="flex-1 relative">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
                      placeholder="Type your message..."
                      rows={1}
                      className="w-full bg-stone-100 border-none rounded-2xl px-5 py-3.5 text-sm resize-none focus:ring-2 focus:ring-tertiary/20"
                    />
                  </div>
                  <button
                    onClick={sendMessage}
                    className="p-3 bg-tertiary text-white rounded-xl hover:bg-tertiary-container transition-colors"
                  >
                    <span className="material-symbols-outlined">send</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden md:flex flex-1 items-center justify-center bg-surface-container-low">
              <div className="text-center">
                <span className="material-symbols-outlined text-6xl text-stone-300 mb-4">chat</span>
                <p className="text-xl font-bold text-stone-500">Select a conversation</p>
                <p className="text-stone-400 mt-2">Choose a chat with a farmer to continue</p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Quote Modal */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-br from-tertiary to-tertiary-container p-8 text-white relative">
              <button
                onClick={() => setShowOfferModal(false)}
                className="absolute right-6 top-6 text-white/60 hover:text-white"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <h2 className="text-3xl font-black tracking-tight mb-2">Send Quote</h2>
              <p className="text-white/80 font-medium text-sm">Make an offer to the farmer</p>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 ml-1">
                  Your Price (per Quintal)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-stone-400">₹</span>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    className="w-full bg-stone-100 border-none rounded-2xl py-4 pl-8 pr-4 text-xl font-black text-on-surface focus:ring-2 focus:ring-tertiary/20"
                    placeholder="2300"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2 ml-1">
                  Quantity (Quintals)
                </label>
                <input
                  type="number"
                  value={offerQuantity}
                  onChange={(e) => setOfferQuantity(e.target.value)}
                  className="w-full bg-stone-100 border-none rounded-2xl py-4 px-4 text-xl font-black text-on-surface focus:ring-2 focus:ring-tertiary/20"
                  placeholder="40"
                />
              </div>

              {offerPrice && offerQuantity && (
                <div className="bg-tertiary-fixed/30 p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-tertiary uppercase tracking-wider">Total Value</p>
                    <p className="text-2xl font-black text-on-tertiary-fixed">
                      ₹{(parseInt(offerPrice) * parseInt(offerQuantity)).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-tertiary text-3xl opacity-20">payments</span>
                </div>
              )}

              <button
                onClick={sendOffer}
                className="w-full py-4 bg-gradient-to-r from-tertiary to-tertiary-container text-white font-black rounded-2xl text-lg shadow-xl shadow-tertiary/20 active:scale-[0.98] transition-all"
              >
                Send Quote
              </button>
              <p className="text-center text-[10px] text-stone-400 font-medium italic">
                Quotes are valid for 24 hours only.
              </p>
            </div>
          </div>
        </div>
      )}

      <BottomNav />

      <style>{`
        .icon-filled {
          font-variation-settings: 'FILL' 1;
        }
      `}</style>
    </div>
  )
}
