# NutriLink — Smart Food Sustainability & Health Platform

A modern, responsive React application designed for hackathon MVP that connects food donors with receivers while providing AI-powered nutrition analysis.

## Features

### 1. Landing Page
- Hero section with compelling tagline: "Connect. Conserve. Consume Smartly."
- Real-time KPI cards showing:
  - Total Meals Saved
  - Donations Today
  - Active Users
- Quick action buttons to access main features
- Responsive design with modern animations

### 2. Donor Dashboard
- Create new food donations with:
  - Title and quantity (meals)
  - Expiration date/time
  - Pickup address (with geolocation support)
  - Food tags (veg, non-veg, vegan, gluten-free)
  - Photo upload capability
- View and manage active donations
- Real-time status tracking (available, claimed, expired)
- Distance calculations from receiver location

### 3. Receiver Dashboard (NGO)
- Browse nearby food donations
- Two view modes:
  - **List View**: Sorted by distance with detailed cards
  - **Map View**: Interactive pin-based map showing donation locations
- Claim donations with one click
- Filter by dietary preferences
- Real-time availability updates

### 4. Food Scanner
- AI-powered image upload and analysis
- Drag-and-drop interface + camera capture
- Detailed nutrition breakdown:
  - Calories, carbs, protein, fat, sugar, sodium
- OCR ingredient detection
- Health alerts for high-risk nutrients
- Healthier food recommendations
- Save scans to history

### 5. Food History
- Timeline view of all food scans
- Health score tracking with visual indicators
- Nutrition trends and insights
- Weekly streak tracking
- Personalized recommendations

### 6. Admin Metrics Dashboard
- Platform-wide statistics:
  - Total meals donated
  - Active users and donations
  - Waste reduction metrics
  - System health indicators
- Recent activity feed
- Top donors leaderboard
- Performance metrics (uptime, user satisfaction)

### 7. Shared Components
- **Header**: Responsive navigation with authentication modal
- **Footer**: Contact information and quick links
- **Help Chat**: Floating chat button with AI assistant
- **Auth Modal**: Login/register functionality

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Supabase** (configured for future backend integration)

## Design Language

- **Primary Color**: Green (#2F8F4E)
- **Accent Color**: Orange (#FF9F43)
- **Background**: Neutral Gray (#F6F7F9)
- **Typography**: Inter font family
- **Rounded Corners**: 2xl (16px) for cards
- **Shadows**: Soft, subtle shadows for depth
- **Spacing**: 8px grid system

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Demo Mode

The application includes sample data in `/src/constants/index.ts` that allows you to demo all features without a backend:

- **SAMPLE_DONATIONS**: Pre-populated food donations with locations
- **SAMPLE_SCAN_RESPONSE**: Mock nutrition analysis results
- **SAMPLE_HISTORY**: Example food scan history

## API Integration

To connect to a real backend, update the API endpoints in `/src/constants/index.ts`:

```typescript
export const API_ENDPOINTS = {
  AUTH_LOGIN: '/api/auth/login',
  DONATIONS_CREATE: '/api/donations',
  DONATIONS_LIST: '/api/donations',
  SCAN: '/api/scan',
  HISTORY: '/api/history'
};
```

### Expected API Contracts

#### POST /api/auth/login
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

#### POST /api/donations
```json
{
  "title": "Buffet leftovers",
  "qty": 25,
  "expiresAt": "2025-10-26T12:00:00Z",
  "pickupAddress": "123 Main St",
  "lat": 12.9716,
  "lng": 77.5946,
  "tags": ["veg"]
}
```
**Response:**
```json
{
  "success": true,
  "donation": { /* donation object */ }
}
```

#### GET /api/donations?lat=12.9716&lng=77.5946
**Response:**
```json
[
  {
    "id": "d1",
    "title": "Buffet leftovers",
    "qty": 25,
    "expiresAt": "2025-10-26T12:00:00Z",
    "lat": 12.9716,
    "lng": 77.5946,
    "tags": ["veg"],
    "distanceKm": 1.2,
    "status": "available",
    "pickupAddress": "123 Main St"
  }
]
```

#### POST /api/scan
```json
{
  "image": "base64_encoded_image"
}
```
**Response:**
```json
{
  "ingredients": ["wheat flour", "sugar", "vanilla", "salt"],
  "nutrition": {
    "calories": 420,
    "carbs": 58,
    "protein": 6,
    "fat": 18,
    "sugar": 30,
    "sodium_mg": 320
  },
  "health_alerts": [
    "High sugar — risk increase for diabetes if frequent",
    "High calories — consider smaller portion"
  ]
}
```

#### GET /api/history/:userId
**Response:**
```json
[
  {
    "scanId": "s1",
    "date": "2025-10-24T10:30:00Z",
    "nutrition": {
      "calories": 420,
      "carbs": 58,
      "protein": 6,
      "fat": 18
    },
    "imageUrl": "https://example.com/scan.jpg",
    "healthScore": 65
  }
]
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=https://your-api.com
```

## Project Structure

```
src/
├── components/          # Shared UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── AuthModal.tsx
│   ├── HelpChat.tsx
│   └── MapView.tsx
├── pages/              # Main application pages
│   ├── LandingPage.tsx
│   ├── DonorDashboard.tsx
│   ├── ReceiverDashboard.tsx
│   ├── ScanPage.tsx
│   ├── FoodHistoryPage.tsx
│   └── AdminMetrics.tsx
├── constants/          # App constants and sample data
│   └── index.ts
├── App.tsx            # Main app component with routing
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## Customization

### Colors

Update colors in `/src/constants/index.ts`:

```typescript
export const COLORS = {
  primary: '#2F8F4E',
  accent: '#FF9F43',
  background: '#F6F7F9',
  text: '#111827',
  // ... more colors
};
```

### Sample Data

Modify mock data in `/src/constants/index.ts` to match your demo needs:

```typescript
export const SAMPLE_DONATIONS: Donation[] = [
  // Add your sample donations here
];
```

## Responsive Design

The application is fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components adapt gracefully across screen sizes with:
- Collapsible mobile navigation
- Stacked layouts on mobile
- Optimized touch targets
- Readable font sizes

## Accessibility

- Semantic HTML elements
- ARIA labels where appropriate
- Keyboard navigation support
- Sufficient color contrast ratios
- Focus states on interactive elements

## Performance

- Lazy loading for images
- Optimized bundle size with Vite
- CSS-in-JS with inline styles for critical path
- Minimal external dependencies
- Fast initial page load

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this for your hackathon project!

## Contributing

This is a hackathon MVP. Feel free to fork and modify as needed for your specific use case.

## Support

For questions or issues, contact the development team or check the inline documentation in the code.

---

Built with care for a sustainable future. Happy hacking!
