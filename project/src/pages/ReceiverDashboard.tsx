import { useState, useEffect } from 'react';
import { MapPin, Clock, Tag, Package, Map as MapIcon, List, X, Heart } from 'lucide-react';
import { Donation } from '../constants';
import MapView from '../components/MapView';
import { donationAPI } from '../utils/api';

export default function ReceiverDashboard() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [selectedDonation, setSelectedDonation] = useState<Donation | null>(null);

  // Get current user ID from localStorage
  const getCurrentUserId = () => {
    try {
      const userStr = localStorage.getItem('nutrilink_user');
      if (userStr) {
        const user = JSON.parse(userStr);
        return user._id || user.id;
      }
    } catch (error) {
      console.error('Error getting user ID:', error);
    }
    return null;
  };

  const currentUserId = getCurrentUserId();

  // Load all available donations from backend
  useEffect(() => {
    loadDonations();
  }, []);

  const loadDonations = async () => {
    // Mock donations from other community members for hackathon demo
    const mockCommunityDonations: Donation[] = [
      {
        id: 'mock-1',
        title: 'Fresh Vegetables',
        qty: 10,
        expiresAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
        lat: 12.9716,
        lng: 77.5946,
        tags: ['Vegetables', 'Organic'],
        distanceKm: 1.2,
        status: 'available',
        pickupAddress: 'Green Valley Farm, Whitefield, Bangalore',
        photos: [],
        donorId: 'donor-ram'
      },
      {
        id: 'mock-2',
        title: 'Bakery Items - Bread & Pastries',
        qty: 25,
        expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(),
        lat: 12.9352,
        lng: 77.6245,
        tags: ['Bakery', 'Fresh'],
        distanceKm: 2.5,
        status: 'available',
        pickupAddress: 'Sunrise Bakery, Indiranagar, Bangalore',
        photos: [],
        donorId: 'donor-priya'
      },
      {
        id: 'mock-3',
        title: 'Cooked Rice & Dal',
        qty: 15,
        expiresAt: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
        lat: 12.9698,
        lng: 77.7500,
        tags: ['Prepared Food', 'Vegetarian'],
        distanceKm: 3.8,
        status: 'available',
        pickupAddress: 'Community Kitchen, Marathahalli, Bangalore',
        photos: [],
        donorId: 'donor-ananya'
      },
      {
        id: 'mock-4',
        title: 'Dairy Products - Milk & Yogurt',
        qty: 20,
        expiresAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
        lat: 12.9800,
        lng: 77.6408,
        tags: ['Dairy', 'Fresh'],
        distanceKm: 4.2,
        status: 'available',
          pickupAddress: 'Fresh Dairy Co., HSR Layout, Bangalore',
          photos: [],
          donorId: 'donor-kumar'
        },
        {
          id: 'mock-5',
          title: 'Mixed Fruit Basket',
          qty: 8,
          expiresAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
          lat: 12.9141,
          lng: 77.6411,
          tags: ['Fruits', 'Organic'],
          distanceKm: 5.1,
          status: 'available',
          pickupAddress: 'Organic Market, Koramangala, Bangalore',
          photos: [],
          donorId: 'donor-lakshmi'
        },
        {
          id: 'mock-6',
          title: 'Packaged Snacks & Biscuits',
          qty: 30,
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          lat: 13.0358,
          lng: 77.5970,
          tags: ['Packaged', 'Snacks'],
          distanceKm: 6.3,
          status: 'available',
          pickupAddress: 'Big Bazaar, Yeshwanthpur, Bangalore',
          photos: [],
          donorId: 'donor-rajesh'
        }
      ];

    try {
      setLoading(true);
      const response = await donationAPI.getAll();
      if (response.success && response.data.length > 0) {
        // Convert backend format to frontend format
        const formattedDonations = response.data
          .filter((d: {
            _id: string;
            foodItem: string;
            quantity: string;
            expiryDate: string;
            location: { coordinates: number[] };
            category: string;
            tags?: string[];
            status: string;
            pickupAddress: string;
            photos?: string[];
            donorId: string;
          }) => d.status === 'available') // Only show available
          .map((d: {
            _id: string;
            foodItem: string;
            quantity: string;
            expiryDate: string;
            location: { coordinates: number[] };
            category: string;
            tags?: string[];
            status: string;
            pickupAddress: string;
            photos?: string[];
            donorId: string;
          }) => ({
            id: d._id,
            title: d.foodItem,
            qty: parseInt(d.quantity),
            expiresAt: d.expiryDate,
            lat: d.location.coordinates[1],
            lng: d.location.coordinates[0],
            tags: d.tags && d.tags.length > 0 ? d.tags : [d.category], // Use tags if available, fallback to category
            distanceKm: 0,
            status: d.status,
            pickupAddress: d.pickupAddress,
            photos: d.photos || [],
            donorId: d.donorId
          }));
        
        // Combine backend donations with mock community donations
        const allAvailableDonations = [...formattedDonations, ...mockCommunityDonations];
        setDonations(allAvailableDonations);
      } else {
        // No backend data, show mock community donations
        setDonations(mockCommunityDonations);
      }
    } catch (error) {
      console.error('Failed to load donations:', error);
      // If API fails, show mock community donations
      setDonations(mockCommunityDonations);
    } finally {
      setLoading(false);
    }
  };

  const getTimeLeft = (expiresAt: string) => {
    const now = new Date();
    const expires = new Date(expiresAt);
    const hoursLeft = Math.round((expires.getTime() - now.getTime()) / (1000 * 60 * 60));

    if (hoursLeft < 0) return 'Expired';
    if (hoursLeft < 24) return `${hoursLeft}h left`;
    return `${Math.round(hoursLeft / 24)}d left`;
  };

  const handleClaim = async (donationId: string) => {
    try {
      const response = await donationAPI.claim(donationId);
      if (response.success) {
        alert('Donation claimed successfully! You will receive pickup details via email.');
        loadDonations(); // Reload to update the list
      }
    } catch (error: unknown) {
      console.error('Failed to claim donation:', error);
      const err = error as { response?: { data?: { message?: string } } };
      alert(err.response?.data?.message || 'Failed to claim donation.');
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section - Beautiful & Eye-catching */}
        <div className="relative overflow-hidden rounded-3xl mb-8 shadow-2xl">
          {/* Gradient Background - Coral to Pink */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-400 via-pink-500 to-fuchsia-600"></div>
          
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full -ml-48 -mb-48"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-white opacity-5 rounded-full"></div>
          
          {/* Content */}
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Heart className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-4 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium text-white">
                    Food Available Near You
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white">
                  Find Food
                </h1>
                <p className="text-pink-50 text-lg md:text-xl mb-6 max-w-2xl">
                  Discover fresh food donations from your community. Help reduce waste while getting nutritious meals.
                </p>
                <div className="flex flex-wrap gap-4 text-white">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Nearby Donations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Fresh & Timely</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Quality Food</span>
                  </div>
                </div>
              </div>
              
              {/* Stats Card */}
              <div className="mt-6 md:mt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">{donations.length}</div>
                  <div className="text-pink-100 text-sm font-medium">Available Now</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>
              Available Donations
            </h2>
            <p style={{ color: '#4B5563' }}>
              {donations.length} donations available nearby
            </p>
          </div>

          <div className="flex items-center space-x-2 bg-white rounded-full p-1 shadow-sm">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                viewMode === 'list' ? 'text-white' : ''
              }`}
              style={{
                backgroundColor: viewMode === 'list' ? '#2F8F4E' : 'transparent',
                color: viewMode === 'list' ? 'white' : '#4B5563'
              }}
            >
              <List className="w-4 h-4 inline mr-2" />
              List
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                viewMode === 'map' ? 'text-white' : ''
              }`}
              style={{
                backgroundColor: viewMode === 'map' ? '#2F8F4E' : 'transparent',
                color: viewMode === 'map' ? 'white' : '#4B5563'
              }}
            >
              <MapIcon className="w-4 h-4 inline mr-2" />
              Map
            </button>
          </div>
        </div>

        {viewMode === 'map' ? (
          <div className="space-y-6">
            {loading ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <p className="text-gray-600">Loading donations...</p>
              </div>
            ) : (
              <>
                <MapView
                  donations={donations}
                  onSelectDonation={setSelectedDonation}
                />

                {selectedDonation && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#111827' }}>
                      {selectedDonation.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm mb-2" style={{ color: '#2F8F4E' }}>
                      <MapPin className="w-4 h-4" />
                      <span className="font-semibold">{selectedDonation.distanceKm} km away</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleClaim(selectedDonation.id)}
                    className="px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105"
                    style={{ backgroundColor: '#2F8F4E' }}
                  >
                    Claim Now
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                    <Package className="w-4 h-4" />
                    <span>{selectedDonation.qty} meals</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                    <Clock className="w-4 h-4" />
                    <span>{getTimeLeft(selectedDonation.expiresAt)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {selectedDonation.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
              </>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <p className="text-gray-600">Loading donations...</p>
              </div>
            ) : donations.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-2">No donations available</p>
                <p className="text-sm text-gray-500">Check back soon for new donations!</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm" style={{ color: '#4B5563' }}>
                    {donations.length} donations available
                  </p>
                  <div className="flex items-center space-x-2 text-sm" style={{ color: '#2F8F4E' }}>
                    <MapPin className="w-4 h-4" />
                    <span className="font-medium">Sorted by distance</span>
                  </div>
                </div>

                {donations
                  .sort((a, b) => a.distanceKm - b.distanceKm)
                  .map((donation) => (
                <div
                  key={donation.id}
                  className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-xl font-semibold" style={{ color: '#111827' }}>
                              {donation.title}
                            </h3>
                            {donation.donorId === currentUserId && (
                              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-200">
                                ✨ Your Donation
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm font-semibold" style={{ color: '#2F8F4E' }}>
                          <MapPin className="w-4 h-4" />
                          <span>{donation.distanceKm} km</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                        <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                          <Package className="w-4 h-4" />
                          <span>{donation.qty} meals available</span>
                        </div>

                        <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                          <Clock className="w-4 h-4" />
                          <span>{getTimeLeft(donation.expiresAt)}</span>
                        </div>

                        <div className="flex items-center space-x-2 text-sm sm:col-span-2" style={{ color: '#4B5563' }}>
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span>{donation.pickupAddress}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {donation.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1"
                            style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                          >
                            <Tag className="w-3 h-3" />
                            <span>{tag}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2 lg:justify-center">
                      <button
                        onClick={() => handleClaim(donation.id)}
                        className="flex-1 lg:flex-none px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105 whitespace-nowrap"
                        style={{ backgroundColor: '#2F8F4E' }}
                      >
                        Claim Now
                      </button>
                      <button
                        onClick={() => setSelectedDonation(donation)}
                        className="px-6 py-3 rounded-full font-semibold transition-colors hover:bg-gray-300 whitespace-nowrap"
                        style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              </>
            )}
          </div>
        )}

        {/* Detail Modal */}
        {selectedDonation && viewMode === 'list' && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
                    {selectedDonation.title}
                  </h2>
                  {selectedDonation.donorId === currentUserId && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 border border-purple-200">
                      ✨ Your Donation
                    </span>
                  )}
                </div>
                <button
                  onClick={() => setSelectedDonation(null)}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-500">STATUS</h3>
                  <span
                    className="px-4 py-2 rounded-full text-sm font-semibold text-white inline-block"
                    style={{ backgroundColor: '#2F8F4E' }}
                  >
                    {selectedDonation.status || 'available'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold mb-2 text-gray-500">QUANTITY</h3>
                    <div className="flex items-center space-x-2">
                      <Package className="w-5 h-5" style={{ color: '#2F8F4E' }} />
                      <span className="text-xl font-bold">{selectedDonation.qty} meals</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold mb-2 text-gray-500">DISTANCE</h3>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5" style={{ color: '#FF9F43' }} />
                      <span className="text-xl font-bold">{selectedDonation.distanceKm} km away</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-500">EXPIRES</h3>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-5 h-5" style={{ color: '#EF4444' }} />
                    <span className="text-lg font-semibold">{getTimeLeft(selectedDonation.expiresAt)}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 text-gray-500">PICKUP ADDRESS</h3>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-5 h-5 mt-1" style={{ color: '#4B5563' }} />
                    <span className="text-lg">{selectedDonation.pickupAddress}</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-3 text-gray-500">TAGS</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDonation.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-2 rounded-full text-sm font-medium"
                        style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      handleClaim(selectedDonation.id);
                      setSelectedDonation(null);
                    }}
                    className="w-full py-4 rounded-full text-white font-semibold text-lg transition-transform hover:scale-105"
                    style={{ backgroundColor: '#2F8F4E' }}
                  >
                    Claim This Donation
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
