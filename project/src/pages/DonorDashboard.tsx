import { useState, useEffect } from 'react';
import { Plus, MapPin, Clock, Package, Upload, X, Navigation, Heart, Users, TrendingUp } from 'lucide-react';
import { Donation } from '../constants';
import { getCurrentLocationWithAddress } from '../utils/locationService';
import { donationAPI } from '../utils/api';

export default function DonorDashboard() {
  const [myDonations, setMyDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteReason, setDeleteReason] = useState('');
  const [locationLoading, setLocationLoading] = useState(false);
  const [customTag, setCustomTag] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    qty: '',
    expiresAt: '',
    pickupAddress: '',
    tags: [] as string[],
    photos: [] as string[]
  });

  // Load user's donations from backend on mount
  useEffect(() => {
    loadMyDonations();
  }, []);

    const loadMyDonations = async () => {
    try {
      setLoading(true);
      const response = await donationAPI.getMyDonations();
      console.log('My donations response:', response);
      
      if (response.success && response.data.length > 0) {
        const formattedDonations = response.data.map((d: {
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
        setMyDonations(formattedDonations);
      } else {
        setMyDonations([]);
      }
    } catch (error: unknown) {
      console.error('Failed to load donations:', error);
      setMyDonations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      console.log('Creating donation:', formData);
      
      // Map tag to category
      const categoryMap: { [key: string]: string } = {
        'veg': 'Prepared Food',
        'non-veg': 'Prepared Food',
        'vegan': 'Prepared Food',
        'gluten-free': 'Prepared Food'
      };
      
      const category = formData.tags.length > 0 
        ? (categoryMap[formData.tags[0]] || 'Prepared Food')
        : 'Prepared Food';

      const response = await donationAPI.create({
        foodItem: formData.title,
        quantity: formData.qty,
        category: category,
        tags: formData.tags, // Send the actual tags selected
        expiryDate: formData.expiresAt,
        pickupAddress: formData.pickupAddress,
        location: {
          coordinates: [77.5946, 12.9716] // [longitude, latitude] - Default Bangalore coordinates
        },
        photos: formData.photos
      });

      if (response.success) {
        alert('Donation created successfully!');
        loadMyDonations(); // Reload donations
        setFormData({
          title: '',
          qty: '',
          expiresAt: '',
          pickupAddress: '',
          tags: [],
          photos: []
        });
        setShowForm(false);
      }
    } catch (error: unknown) {
      console.error('Failed to create donation:', error);
      const err = error as { response?: { data?: { message?: string } } };
      const errorMessage = err.response?.data?.message || 'Failed to create donation. Please try again.';
      alert(errorMessage);
    }
  };

  const toggleTag = (tag: string) => {
    if (formData.tags.includes(tag)) {
      setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
    } else {
      setFormData({ ...formData, tags: [...formData.tags, tag] });
    }
  };

  const addCustomTag = () => {
    if (customTag.trim() && !formData.tags.includes(customTag.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, customTag.trim()] });
      setCustomTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tagToRemove) });
  };

  const handleAutoDetectLocation = async () => {
    setLocationLoading(true);
    try {
      const locationData = await getCurrentLocationWithAddress();
      setFormData({ ...formData, pickupAddress: locationData.address });
      alert('Location detected successfully!');
    } catch {
      alert('Failed to detect location. Please enter manually or enable location permissions.');
    } finally {
      setLocationLoading(false);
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

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'available':
        return '#2F8F4E';
      case 'claimed':
        return '#FF9F43';
      case 'expired':
        return '#EF4444';
      default:
        return '#2F8F4E';
    }
  };

  const handleEdit = (donation: Donation) => {
    setEditingId(donation.id);
    setFormData({
      title: donation.title,
      qty: donation.qty.toString(),
      expiresAt: donation.expiresAt,
      pickupAddress: donation.pickupAddress || '',
      tags: donation.tags,
      photos: donation.photos || []
    });
    setShowForm(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      try {
        // Map tag to category
        const categoryMap: { [key: string]: string } = {
          'veg': 'Prepared Food',
          'non-veg': 'Prepared Food',
          'vegan': 'Prepared Food',
          'gluten-free': 'Prepared Food'
        };
        
        const category = formData.tags.length > 0 
          ? (categoryMap[formData.tags[0]] || 'Prepared Food')
          : 'Prepared Food';

        const response = await donationAPI.update(editingId, {
          foodItem: formData.title,
          quantity: formData.qty,
          category: category,
          expiryDate: formData.expiresAt,
          pickupAddress: formData.pickupAddress,
          photos: formData.photos
        });

        if (response.success) {
          alert('Donation updated successfully!');
          loadMyDonations();
          setEditingId(null);
          setFormData({
            title: '',
            qty: '',
            expiresAt: '',
            pickupAddress: '',
            tags: [],
            photos: []
          });
          setShowForm(false);
        }
      } catch (error: unknown) {
        console.error('Failed to update donation:', error);
        const err = error as { response?: { data?: { message?: string } } };
        alert(err.response?.data?.message || 'Failed to update donation. Please try again.');
      }
    }
  };

  const handleDelete = async () => {
    if (deletingId && deleteReason) {
      try {
        const response = await donationAPI.delete(deletingId, deleteReason);
        if (response.success) {
          alert('Donation deleted successfully!');
          loadMyDonations();
          setDeletingId(null);
          setDeleteReason('');
        }
      } catch (error: unknown) {
        console.error('Failed to delete donation:', error);
        const err = error as { response?: { data?: { message?: string } } };
        alert(err.response?.data?.message || 'Failed to delete donation. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section - Beautiful & Eye-catching */}
        <div className="relative overflow-hidden rounded-3xl mb-8 shadow-2xl">
          {/* Gradient Background with animated pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-green-600 to-emerald-700"></div>
          
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -ml-48 -mb-48"></div>
          
          {/* Content */}
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                    <Package className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-4 py-1 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium text-white">
                    Make a Difference Today
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-3 text-white">
                  Donate Food
                </h1>
                <p className="text-green-50 text-lg md:text-xl mb-6 max-w-2xl">
                  Share your surplus and help feed the community. Every meal counts in fighting hunger.
                </p>
                <div className="flex flex-wrap gap-4 text-white">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Heart className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Help Those in Need</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Build Community</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium">Reduce Waste</span>
                  </div>
                </div>
              </div>
              
              {/* Stats Card */}
              <div className="mt-6 md:mt-0 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
                <div className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">{myDonations.length}</div>
                  <div className="text-green-100 text-sm font-medium">Active Donations</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>
              Your Donations
            </h2>
            <p style={{ color: '#4B5563' }}>
              Manage and track your food donations
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105 flex items-center space-x-2"
            style={{ backgroundColor: '#2F8F4E' }}
          >
            <Plus className="w-5 h-5" />
            <span>Create Donation</span>
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold" style={{ color: '#111827' }}>
                {editingId ? 'Edit Donation' : 'New Donation'}
              </h2>
              <button
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setFormData({
                    title: '',
                    qty: '',
                    expiresAt: '',
                    pickupAddress: '',
                    tags: [],
                    photos: []
                  });
                }}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={editingId ? handleUpdate : handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                    placeholder="e.g., Buffet leftovers"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>
                    Quantity (meals)
                  </label>
                  <input
                    type="number"
                    value={formData.qty}
                    onChange={(e) => setFormData({ ...formData, qty: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                    placeholder="e.g., 25"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#111827' }}>
                    Expires At
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.expiresAt}
                    onChange={(e) => setFormData({ ...formData, expiresAt: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                    required
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium" style={{ color: '#111827' }}>
                      Pickup Address
                    </label>
                    <button
                      type="button"
                      onClick={handleAutoDetectLocation}
                      disabled={locationLoading}
                      className="flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
                      style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{locationLoading ? 'Detecting...' : 'Use Current Location'}</span>
                    </button>
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#4B5563' }} />
                    <input
                      type="text"
                      value={formData.pickupAddress}
                      onChange={(e) => setFormData({ ...formData, pickupAddress: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                      placeholder="Enter pickup address"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: '#111827' }}>
                  Tags
                </label>
                
                {/* Predefined Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {['veg', 'non-veg', 'vegan', 'gluten-free', 'organic', 'halal', 'kosher', 'dairy-free', 'nut-free', 'soy-free'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                      style={{
                        backgroundColor: formData.tags.includes(tag) ? '#2F8F4E' : '#F3F4F6',
                        color: formData.tags.includes(tag) ? 'white' : '#4B5563'
                      }}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                {/* Custom Tag Input */}
                <div className="mt-3">
                  <label className="block text-xs font-medium mb-2 text-gray-600">
                    Add Custom Tag
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customTag}
                      onChange={(e) => setCustomTag(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomTag();
                        }
                      }}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2"
                      placeholder="e.g., spicy, home-made, etc."
                    />
                    <button
                      type="button"
                      onClick={addCustomTag}
                      className="px-4 py-2 rounded-xl font-medium transition-colors"
                      style={{ backgroundColor: '#2F8F4E', color: 'white' }}
                    >
                      Add
                    </button>
                  </div>
                </div>

                {/* Selected Tags Display */}
                {formData.tags.length > 0 && (
                  <div className="mt-3">
                    <label className="block text-xs font-medium mb-2 text-gray-600">
                      Selected Tags ({formData.tags.length})
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2"
                          style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                        >
                          {tag}
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="hover:bg-green-200 rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-3" style={{ color: '#111827' }}>
                  Photos (optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-gray-400 transition-colors cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2" style={{ color: '#4B5563' }} />
                  <p className="text-sm" style={{ color: '#4B5563' }}>
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({
                      title: '',
                      qty: '',
                      expiresAt: '',
                      pickupAddress: '',
                      tags: [],
                      photos: []
                    });
                  }}
                  className="px-6 py-3 rounded-full font-semibold transition-colors"
                  style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105"
                  style={{ backgroundColor: '#2F8F4E' }}
                >
                  {editingId ? 'Update Donation' : 'Create Donation'}
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-12 bg-white rounded-2xl">
              <p className="text-gray-600">Loading your donations...</p>
            </div>
          ) : myDonations.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl">
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-2">No donations yet</p>
              <p className="text-sm text-gray-500">Create your first donation to help the community!</p>
            </div>
          ) : (
            myDonations.map((donation) => (
            <div key={donation.id} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-semibold" style={{ color: '#111827' }}>
                      {donation.title}
                    </h3>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{ backgroundColor: getStatusColor(donation.status) }}
                    >
                      {donation.status || 'available'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                      <Package className="w-4 h-4" />
                      <span>{donation.qty} meals</span>
                    </div>

                    <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                      <Clock className="w-4 h-4" />
                      <span>{getTimeLeft(donation.expiresAt)}</span>
                    </div>

                    <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
                      <MapPin className="w-4 h-4" />
                      <span>{donation.pickupAddress}</span>
                    </div>

                    <div className="flex items-center space-x-2 flex-wrap gap-2 mt-3">
                      {donation.tags.map((tag) => (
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
                </div>

                <div className="flex flex-row md:flex-col gap-2">
                  {donation.status === 'available' && (
                    <>
                      <button
                        onClick={() => handleEdit(donation)}
                        className="px-4 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-gray-200"
                        style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeletingId(donation.id)}
                        className="px-4 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-red-300"
                        style={{ backgroundColor: '#FEE2E2', color: '#EF4444' }}
                      >
                        Delete
                      </button>
                    </>
                  )}
                  {donation.status === 'claimed' && (
                    <div className="px-4 py-2 rounded-xl text-sm font-medium text-center" style={{ backgroundColor: '#D1FAE5', color: '#2F8F4E' }}>
                      ✓ Food Donated Successfully
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
          )}
        </div>

        {/* Delete Confirmation Modal */}
        {deletingId && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full">
              <h2 className="text-2xl font-bold mb-4" style={{ color: '#111827' }}>
                Confirm Deletion
              </h2>
              <p className="mb-6 text-gray-600">
                Why are you deleting this donation?
              </p>
              
              <div className="space-y-3 mb-6">
                <label className="flex items-center space-x-3 p-3 border-2 rounded-xl cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="deleteReason"
                    value="completed"
                    checked={deleteReason === 'completed'}
                    onChange={(e) => setDeleteReason(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="font-medium">Donation completed successfully</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border-2 rounded-xl cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="deleteReason"
                    value="expired"
                    checked={deleteReason === 'expired'}
                    onChange={(e) => setDeleteReason(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="font-medium">Food expired/no longer available</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border-2 rounded-xl cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="deleteReason"
                    value="mistake"
                    checked={deleteReason === 'mistake'}
                    onChange={(e) => setDeleteReason(e.target.value)}
                    className="w-5 h-5"
                  />
                  <span className="font-medium">Created by mistake</span>
                </label>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setDeletingId(null);
                    setDeleteReason('');
                  }}
                  className="flex-1 px-6 py-3 rounded-full font-semibold transition-colors"
                  style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  disabled={!deleteReason}
                  className="flex-1 px-6 py-3 rounded-full text-white font-semibold transition-transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#EF4444' }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
