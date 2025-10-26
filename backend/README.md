# NutriLink Backend API

Complete backend API for NutriLink food donation and nutrition scanning platform.

## Features

- ✅ User authentication (Register/Login) with JWT
- ✅ Food donation management with geolocation
- ✅ OCR-based nutrition label scanning
- ✅ Scan history tracking
- ✅ Distance-based donation matching
- ✅ MongoDB integration

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **OCR**: Tesseract.js
- **File Upload**: Multer
- **Security**: bcryptjs for password hashing

## Installation

1. Install dependencies:
```bash
cd backend
npm install
```

2. Create `.env` file with:
```
MONGODB_URI=mongodb://localhost:27017/nutrilink
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

3. Make sure MongoDB is running on your laptop

4. Start the server:
```bash
npm run dev    # Development with nodemon
npm start      # Production
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Donations
- `POST /api/donations` - Create donation (Protected)
- `GET /api/donations` - Get all donations
- `GET /api/donations?near=lat,lng` - Get nearby donations
- `GET /api/donations/my-donations` - Get user's donations (Protected)
- `PUT /api/donations/:id` - Update donation (Protected)
- `DELETE /api/donations/:id` - Delete donation (Protected)
- `POST /api/donations/:id/claim` - Claim donation (Protected)

### Food Scanning
- `POST /api/scan` - Scan food label (Protected, multipart/form-data)
- `GET /api/scan/history/:userId` - Get scan history (Protected)
- `GET /api/scan/:id` - Get scan details (Protected)

## Database Models

### User
- name, email, password (hashed)
- userType (user/admin)
- location (address, coordinates)
- stats (meals donated/received, scans, impact score)

### Donation
- Food item details (name, quantity, category, expiry)
- Location (coordinates, address)
- Status (available, claimed, completed, deleted)
- Donor and claimer info

### Scan
- Image URL
- OCR extracted text
- Parsed nutrition data
- User reference

## Testing

Use the included API endpoints documentation or Postman collection to test all endpoints.

Health check: http://localhost:5000/api/health
