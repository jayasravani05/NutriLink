export const COLORS = {
  primary: '#2F8F4E',
  accent: '#FF9F43',
  background: '#F6F7F9',
  text: '#111827',
  white: '#FFFFFF',
  gray: {
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    600: '#4B5563',
    700: '#374151',
  }
};

export interface Donation {
  id: string;
  title: string;
  qty: number;
  expiresAt: string;
  lat: number;
  lng: number;
  tags: string[];
  distanceKm: number;
  status?: 'available' | 'claimed' | 'expired';
  pickupAddress?: string;
  photos?: string[];
  donorId?: string;
}

export interface ScanResponse {
  ingredients: string[];
  nutrition: {
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
    sugar: number;
    sodium_mg: number;
  };
  health_alerts: string[];
}

export interface HistoryItem {
  scanId: string;
  date: string;
  nutrition: {
    calories: number;
    carbs: number;
    protein: number;
    fat: number;
  };
  imageUrl?: string;
  healthScore?: number;
}

export const SAMPLE_DONATIONS: Donation[] = [
  {
    id: "d1",
    title: "Buffet leftovers",
    qty: 25,
    expiresAt: "2025-10-26T12:00:00Z",
    lat: 12.9716,
    lng: 77.5946,
    tags: ["veg"],
    distanceKm: 1.2,
    status: 'available',
    pickupAddress: "123 MG Road, Bangalore",
    photos: [],
    donorId: "user123" // Your donations
  },
  {
    id: "d2",
    title: "Party snacks",
    qty: 10,
    expiresAt: "2025-10-25T20:00:00Z",
    lat: 12.9711,
    lng: 77.5950,
    tags: ["non-veg"],
    distanceKm: 0.4,
    status: 'available',
    pickupAddress: "456 Brigade Road, Bangalore",
    photos: [],
    donorId: "user123" // Your donations
  },
  {
    id: "d3",
    title: "Fresh vegetables",
    qty: 15,
    expiresAt: "2025-10-27T18:00:00Z",
    lat: 12.9700,
    lng: 77.5940,
    tags: ["veg"],
    distanceKm: 2.1,
    status: 'available',
    pickupAddress: "789 Koramangala, Bangalore",
    donorId: "user123" // Your donations
  }
];

// All available donations (for Find Food page) - includes YOUR donations + others
export const ALL_DONATIONS: Donation[] = [
  // Your donations
  ...SAMPLE_DONATIONS,
  // Other people's donations
  {
    id: "d4",
    title: "Fresh bread and pastries",
    qty: 20,
    expiresAt: "2025-10-26T18:00:00Z",
    lat: 12.9750,
    lng: 77.5960,
    tags: ["veg"],
    distanceKm: 0.8,
    status: 'available',
    pickupAddress: "101 Indiranagar, Bangalore",
    photos: [],
    donorId: "bakery001"
  },
  {
    id: "d5",
    title: "Cooked rice and curry",
    qty: 30,
    expiresAt: "2025-10-26T14:00:00Z",
    lat: 12.9680,
    lng: 77.5920,
    tags: ["veg", "non-veg"],
    distanceKm: 1.5,
    status: 'available',
    pickupAddress: "234 HSR Layout, Bangalore",
    photos: [],
    donorId: "restaurant123"
  },
  {
    id: "d6",
    title: "Fruit basket",
    qty: 12,
    expiresAt: "2025-10-27T10:00:00Z",
    lat: 12.9730,
    lng: 77.5980,
    tags: ["veg", "vegan"],
    distanceKm: 0.6,
    status: 'available',
    pickupAddress: "567 Whitefield, Bangalore",
    photos: [],
    donorId: "market456"
  },
  {
    id: "d7",
    title: "Sandwich platter",
    qty: 15,
    expiresAt: "2025-10-26T16:00:00Z",
    lat: 12.9690,
    lng: 77.5910,
    tags: ["veg"],
    distanceKm: 1.8,
    status: 'available',
    pickupAddress: "890 Jayanagar, Bangalore",
    photos: [],
    donorId: "cafe789"
  },
  {
    id: "d8",
    title: "Hot soup and rolls",
    qty: 25,
    expiresAt: "2025-10-26T13:00:00Z",
    lat: 12.9760,
    lng: 77.5930,
    tags: ["veg"],
    distanceKm: 1.0,
    status: 'available',
    pickupAddress: "345 BTM Layout, Bangalore",
    photos: [],
    donorId: "ngo001"
  }
];

export const SAMPLE_SCAN_RESPONSE: ScanResponse = {
  ingredients: ["wheat flour", "sugar", "vanilla", "salt"],
  nutrition: {
    calories: 420,
    carbs: 58,
    protein: 6,
    fat: 18,
    sugar: 30,
    sodium_mg: 320
  },
  health_alerts: [
    "High sugar — risk increase for diabetes if frequent",
    "High calories — consider smaller portion"
  ]
};

export const SAMPLE_HISTORY: HistoryItem[] = [
  {
    scanId: "s1",
    date: "2025-10-24T10:30:00Z",
    nutrition: { calories: 420, carbs: 58, protein: 6, fat: 18 },
    healthScore: 65,
    imageUrl: ""
  },
  {
    scanId: "s2",
    date: "2025-10-23T14:15:00Z",
    nutrition: { calories: 250, carbs: 35, protein: 12, fat: 8 },
    healthScore: 78,
    imageUrl: ""
  },
  {
    scanId: "s3",
    date: "2025-10-22T09:00:00Z",
    nutrition: { calories: 180, carbs: 25, protein: 8, fat: 5 },
    healthScore: 85,
    imageUrl: ""
  }
];

export const API_ENDPOINTS = {
  AUTH_LOGIN: '/api/auth/login',
  DONATIONS_CREATE: '/api/donations',
  DONATIONS_LIST: '/api/donations',
  SCAN: '/api/scan',
  HISTORY: '/api/history'
};
