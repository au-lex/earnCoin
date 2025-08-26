# EarnCoin 🪙

A modern video reward platform where users earn coins by watching videos. Built with cutting-edge technologies for optimal performance and user experience.

## 🚀 Features

- **Video Streaming**: High-quality video playback with adaptive streaming
- **Reward System**: Earn coins for each video watched to completion
- **User Authentication**: Secure login and registration system
- **Progress Tracking**: Real-time tracking of video watch progress
- **Coin Wallet**: Integrated wallet system to manage earned coins
- **Leaderboards**: Compete with other users for top earner positions
- **Mobile Responsive**: Seamless experience across all devices
- **Real-time Updates**: Live coin balance updates using WebSocket connections

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Query** - Data fetching and caching
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons

### Backend
- **Express.js** - Fast, minimalist web framework
- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe backend development
- **Socket.io** - Real-time bidirectional communication
- **JWT** - Secure authentication tokens

### Database & Storage
- **MongoDB** - NoSQL database for user data and transactions
- **Redis** - Caching and session management
- **AWS S3** - Video storage and CDN

## 📁 Project Structure

```
earncoin/
├── client/                 # Next.js frontend
│   ├── app/               # App router pages
│   ├── components/        # Reusable UI components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   ├── types/            # TypeScript type definitions
│   └── styles/           # Global styles
├── server/                # Express.js backend
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   └── utils/            # Utility functions
├── shared/                # Shared types and utilities
└── docs/                  # Documentation
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MongoDB instance
- Redis instance

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/earncoin.git
   cd earncoin
   ```

2. **Install dependencies**
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

3. **Environment Setup**
   
   Create `.env.local` in the client directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_SOCKET_URL=http://localhost:8000
   ```

   Create `.env` in the server directory:
   ```env
   PORT=8000
   MONGODB_URI=mongodb://localhost:27017/earncoin
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your-super-secret-jwt-key
   AWS_ACCESS_KEY_ID=your-aws-access-key
   AWS_SECRET_ACCESS_KEY=your-aws-secret-key
   AWS_S3_BUCKET=your-s3-bucket-name
   ```

4. **Start Development Servers**
   
   Terminal 1 - Backend:
   ```bash
   cd server
   npm run dev
   ```

   Terminal 2 - Frontend:
   ```bash
   cd client
   npm run dev
   ```

5. **Visit the Application**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How It Works

1. **User Registration**: Users sign up and receive a starting coin balance
2. **Video Selection**: Browse available