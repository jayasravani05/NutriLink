# 🌱 NutriLink - Smart Food Sustainability & Health Platform

![NutriLink](https://img.shields.io/badge/Status-Active-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![Node](https://img.shields.io/badge/Node.js-18+-green)
![React](https://img.shields.io/badge/React-18.3-blue)

**NutriLink** is a comprehensive full-stack platform that bridges the gap between food donors and receivers while providing AI-powered nutrition analysis. Reduce food waste, fight hunger, and make healthier choices—all in one application.

---

## 🎯 Project Overview

NutriLink connects three key stakeholders:
- **Donors** (Restaurants, Events, Individuals) — Donate surplus food
- **Receivers** (NGOs, Food Banks, Communities) — Claim available food donations
- **General Users** — Scan food labels for instant nutrition insights

### Key Features

✅ **Food Donation Management** — Create, browse, and claim food donations with real-time geolocation  
✅ **Smart Matching** — Distance-based donation matching for efficient pickup  
✅ **OCR Nutrition Scanner** — AI-powered food label scanning with health insights  
✅ **Interactive Maps** — Visualize nearby donations on an interactive map  
✅ **Admin Dashboard** — Monitor platform metrics and user activity  
✅ **Scan History** — Track nutrition intake and health trends over time  
✅ **Real-time Updates** — Live status tracking for donations and claims  

---

## 🏗️ Architecture

```
NutriLink/
├── backend/                 # Node.js + Express API Server
│   ├── server.js           # Main server entry point
│   ├── config/             # Database and app configuration
│   ├── controllers/        # Route controllers (auth, donations, scan)
│   ├── models/             # MongoDB schemas (User, Donation, Scan)
│   ├── routes/             # API route definitions
│   ├── middleware/         # Authentication & validation
│   └── utils/              # OCR, geolocation, nutrition services
│
├── project/                # React + TypeScript Frontend
│   ├── src/
│   │   ├── pages/          # Main app pages
│   │   ├── components/     # Reusable UI components
│   │   ├── constants/      # API endpoints & sample data
│   │   └── utils/          # API client & helper functions
│   └── public/             # Static assets
│
└── Animated Logo Design/   # Standalone logo component
```

---

## 🚀 Getting Started

### Prerequisites

Before running the project, ensure you have:

- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **MongoDB** (v6 or higher) — [Download here](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

### Quick Start Guide

#### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd NutriLink
```

#### 2️⃣ Set Up the Backend

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
# Create a .env file in the backend folder with the following:
```

**backend/.env**
```env
MONGODB_URI=mongodb://localhost:27017/nutrilink
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
PORT=5000
NODE_ENV=development
```

```bash
# Start MongoDB (make sure MongoDB is running)
# Windows: mongod
# Mac/Linux: sudo systemctl start mongod

# Run the backend server
npm run dev
```

✅ Backend should now be running at: **http://localhost:5000**

---

#### 3️⃣ Set Up the Frontend

Open a **new terminal** window:

```bash
# Navigate to frontend directory
cd project

# Install dependencies
npm install

# Run the development server
npm run dev
```

✅ Frontend should now be running at: **http://localhost:5173** (or another port if 5173 is busy)

---

## 🎮 How to Run the Complete Application

### For Development:

1. **Start Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Backend runs on port **5000**

2. **Start Frontend (in a separate terminal):**
   ```bash
   cd project
   npm install
   npm run dev
   ```
   Frontend runs on port **5173**

3. Open your browser and navigate to `http://localhost:5173`

### For Production:

1. **Build Frontend:**
   ```bash
   cd project
   npm run build
   ```

2. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```

3. Serve the `project/dist` folder using a static server or deploy to hosting platform

---

## 📚 Tech Stack

### Backend
| Technology | Purpose |
|-----------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework |
| **MongoDB** | NoSQL database |
| **Mongoose** | MongoDB ODM |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing |
| **Multer** | File upload handling |
| **Tesseract.js** | OCR for nutrition labels |

### Frontend
| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library |
| **TypeScript** | Type-safe JavaScript |
| **Vite** | Build tool & dev server |
| **Tailwind CSS** | Utility-first CSS |
| **Axios** | HTTP client |
| **Lucide React** | Icon library |
| **Framer Motion** | Animations |

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "userType": "donor"
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```http
GET /api/auth/me
Authorization: Bearer <token>
```

---

### Donation Endpoints

#### Create Donation
```http
POST /api/donations
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Buffet Leftovers",
  "quantity": 25,
  "category": "prepared",
  "expiresAt": "2025-10-27T18:00:00Z",
  "location": {
    "address": "123 Main Street, Bangalore",
    "coordinates": [77.5946, 12.9716]
  },
  "tags": ["veg", "indian"]
}
```

#### Get All Donations
```http
GET /api/donations?near=12.9716,77.5946&maxDistance=10
```

#### Claim Donation
```http
POST /api/donations/:id/claim
Authorization: Bearer <token>
```

---

### Scan Endpoints

#### Scan Food Label
```http
POST /api/scan
Authorization: Bearer <token>
Content-Type: multipart/form-data

image: <file>
```

#### Get Scan History
```http
GET /api/scan/history/:userId
Authorization: Bearer <token>
```

---

## 📱 Application Pages

### 1. **Landing Page** (`/`)
- Hero section with compelling call-to-action
- Live KPI metrics (meals saved, donations, users)
- Quick access to donor/receiver dashboards

### 2. **Donor Dashboard** (`/donor`)
- Create new food donations
- Manage active listings
- Track donation status
- Upload food images

### 3. **Receiver Dashboard** (`/receiver`)
- Browse nearby donations (list & map view)
- Filter by dietary preferences
- Claim available food
- Distance-based sorting

### 4. **Food Scanner** (`/scan`)
- Upload or capture food labels
- AI-powered OCR nutrition extraction
- Health alerts for high-risk nutrients
- Get healthier alternatives

### 5. **Food History** (`/history`)
- View past scans
- Track health scores
- Weekly nutrition trends
- Personalized recommendations

### 6. **Admin Metrics** (`/admin`)
- Platform-wide statistics
- User activity monitoring
- Performance metrics
- Top donors leaderboard

---

## 🗃️ Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  userType: String (user/donor/receiver/admin),
  location: {
    address: String,
    coordinates: [Number] // [longitude, latitude]
  },
  stats: {
    mealsDonated: Number,
    mealsReceived: Number,
    totalScans: Number,
    impactScore: Number
  }
}
```

### Donation Model
```javascript
{
  donor: ObjectId (ref: User),
  title: String,
  quantity: Number,
  category: String,
  expiresAt: Date,
  status: String (available/claimed/completed/deleted),
  location: {
    address: String,
    coordinates: [Number]
  },
  tags: [String],
  claimer: ObjectId (ref: User),
  claimedAt: Date
}
```

### Scan Model
```javascript
{
  user: ObjectId (ref: User),
  imageUrl: String,
  ocrText: String,
  nutritionData: {
    calories: Number,
    carbs: Number,
    protein: Number,
    fat: Number,
    sugar: Number,
    sodium_mg: Number
  },
  ingredients: [String],
  healthScore: Number,
  alerts: [String]
}
```

---

## 🎨 Design System

- **Primary Color:** `#2F8F4E` (Green)
- **Accent Color:** `#FF9F43` (Orange)
- **Background:** `#F6F7F9` (Light Gray)
- **Text:** `#111827` (Dark Gray)
- **Typography:** Inter font family
- **Border Radius:** 16px (2xl)
- **Spacing:** 8px grid system

---

## 🔐 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/nutrilink
JWT_SECRET=your_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

### Frontend (.env) [Optional]
```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
```

---

## 🧪 Testing

### Backend Health Check
```bash
curl http://localhost:5000/api/health
```

### Test Authentication
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

---

## 🐛 Troubleshooting

### Port Already in Use
If you see `EADDRINUSE` error:

**Windows (PowerShell):**
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual number)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Check MongoDB URI in `.env` file
- Verify MongoDB port (default: 27017)

### Frontend Can't Connect to Backend
- Verify backend is running on port 5000
- Check CORS settings in `backend/server.js`
- Ensure API base URL is correct in frontend

---

## 📝 Available Scripts

### Backend
| Command | Description |
|---------|-------------|
| `npm start` | Start production server |
| `npm run dev` | Start development server with nodemon |

### Frontend
| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Team

Built with ❤️ for a sustainable future.

---

## 🙏 Acknowledgments

- **Tesseract.js** for OCR capabilities
- **OpenStreetMap** for map data
- **React Icons** for beautiful UI icons
- **Tailwind CSS** for rapid styling

---

## 📧 Support

For questions or support, please contact:
- Email: support@nutrilink.com
- GitHub Issues: [Create an issue](https://github.com/yourusername/nutrilink/issues)

---

## 🚀 Deployment

### Backend Deployment (Railway/Render/Heroku)
1. Push code to GitHub
2. Connect repository to hosting platform
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Run `npm run build` in project folder
2. Deploy `dist` folder to hosting platform
3. Set environment variables
4. Configure build command: `npm run build`
5. Configure output directory: `dist`

---

**Made with 🌱 for a sustainable future | NutriLink © 2025**
