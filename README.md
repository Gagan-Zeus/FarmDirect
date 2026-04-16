# FarmDirect - Digital Marketplace for Direct Farmer-Dealer Vegetable Trading

> A modern web platform connecting Indian farmers directly with vegetable dealers, eliminating middlemen and ensuring fair prices for both parties.

## Features

### For Farmers
- **Crop Listings**: Post and manage crop listings with photos, pricing, and quality tags
- **Real-time Chat**: Communicate directly with buyers through instant messaging
- **Market Prices**: View live mandi prices to set competitive rates
- **Quote Management**: Receive and respond to buyer quotes
- **Profile & Verification**: Build trust with verified profiles and ratings

### For Dealers
- **Browse Marketplace**: Discover fresh produce from verified farmers across India
- **Advanced Filters**: Search by crop type, location, quantity, and price range
- **Send Quotes**: Make offers directly to farmers with negotiation support
- **Saved Listings**: Bookmark interesting listings for quick access
- **Price Trends**: Access market insights and price analytics

### Platform Features
- **Real-time Updates**: Live notifications via Socket.io
- **Responsive Design**: Optimized for mobile and desktop
- **Material Design 3**: Modern, accessible UI with design tokens

## Tech Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** with custom Material Design 3 tokens
- **Zustand** for state management
- **React Hook Form** for form handling
- **React Router v6** for navigation

- **Socket.io Client** for real-time features

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **Socket.io** for WebSocket communication
- **JWT** for authentication
- **Multer** for file uploads
- **Helmet** & **Rate Limiting** for security

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/farmdirect.git
cd farmdirect
```

2. **Setup Server**
```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
```

3. **Setup Client**
```bash
cd ../client
cp .env.example .env
# Edit .env if needed
npm install
```

4. **Seed the Database**
```bash
cd ../server
npm run seed
```

5. **Start Development Servers**

In one terminal (server):
```bash
cd server
npm run dev
```

In another terminal (client):
```bash
cd client
npm run dev
```

6. **Access the Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

### Test Accounts
After seeding, use these credentials:

| Role | Email | Password |
|------|-------|----------|
| Farmer | farmer1@farmdirect.com | password123 |
| Dealer | dealer1@farmdirect.com | password123 |

## Project Structure

```
farmdirect/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   │   ├── auth/       # Landing, Login, Register
│   │   │   ├── farmer/     # Farmer dashboard, listings, chat
│   │   │   ├── dealer/     # Dealer dashboard, browse, chat
│   │   │   └── shared/     # Map, Market Prices
│   │   ├── store/          # Zustand stores
│   │   ├── i18n/           # Translation files
│   │   └── App.jsx         # Main app with routes
│   └── tailwind.config.js  # Design tokens
│
├── server/                 # Express backend
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth, error handling
│   ├── socket/             # Socket.io handlers
│   ├── seeds/              # Database seeding
│   └── server.js           # Entry point
│
└── Stitch/                 # Design exports from Google Stitch
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/verify-email` - Verify email

### Crops
- `GET /api/crops` - List crops (with filters)
- `POST /api/crops` - Create crop listing
- `GET /api/crops/:id` - Get crop details
- `PUT /api/crops/:id` - Update crop
- `DELETE /api/crops/:id` - Delete crop

### Quotes
- `POST /api/quotes` - Send quote to farmer
- `GET /api/quotes` - Get user's quotes
- `PUT /api/quotes/:id` - Accept/reject quote

### Messages
- `GET /api/messages/conversations` - List conversations
- `GET /api/messages/:conversationId` - Get messages
- `POST /api/messages` - Send message

### Market Prices
- `GET /api/market-prices` - Current prices
- `GET /api/market-prices/history` - Price history
- `GET /api/market-prices/trending` - Trending crops

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Backend (Render)
1. Push code to GitHub
2. Create Web Service in Render
3. Set environment variables
4. Deploy

## Environment Variables

### Server
| Variable | Description |
|----------|-------------|
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret for JWT signing |
| PORT | Server port (default: 5000) |
| CLIENT_URL | Frontend URL for CORS |

### Client
| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API URL |
| VITE_SOCKET_URL | Socket.io server URL |

## Design System

The UI follows Material Design 3 principles with custom tokens extracted from Google Stitch prototypes:

- **Primary**: `#0d631b` (Agricultural Green)
- **Tertiary**: `#774c00` (Harvest Gold)
- **Surface Hierarchy**: Multiple surface levels for depth
- **Typography**: Be Vietnam Pro (headlines), Inter (body)
- **No visible borders**: Tonal layering for separation
- **Glassmorphism**: 80% opacity with backdrop blur

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please open a GitHub issue.

---

Built with passion for Indian farmers and the agricultural ecosystem.

*Kisan Sahayak - Cultivating Trust*
