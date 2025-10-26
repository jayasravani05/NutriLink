import { useState } from 'react';
import { Heart, Mail, Lock, Eye, EyeOff, Users, Package, Scan, MapPin, Navigation } from 'lucide-react';
import { getCurrentLocationWithAddress } from '../utils/locationService';
import { authAPI } from '../utils/api';

interface UserLoginPageProps {
  onNavigate: (page: string) => void;
  onLoginSuccess: () => void;
}

export default function UserLoginPage({ onNavigate, onLoginSuccess }: UserLoginPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  const handleAutoDetectLocation = async () => {
    setLocationLoading(true);
    try {
      const locationData = await getCurrentLocationWithAddress();
      setAddress(locationData.address);
      setCity(locationData.city);
      setState(locationData.state);
      setPincode(locationData.pincode);
      alert('Location detected successfully!');
    } catch {
      alert('Failed to detect location. Please enter manually or enable location permissions.');
    } finally {
      setLocationLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // Login
        console.log('🔐 Attempting login with:', { email });
        const response = await authAPI.login({ email, password });
        console.log('✅ Login response:', response);
        if (response.success) {
          alert(`Welcome back, ${response.data.user.name}!`);
          onLoginSuccess();
          onNavigate('user-dashboard');
        }
      } else {
        // Register
        const locationData = address ? {
          address,
          city,
          state,
          pincode,
          coordinates: {
            lat: 0, // Will be updated with real coordinates
            lng: 0
          }
        } : undefined;

        console.log('📝 Attempting registration with:', { name, email, userType: 'user', hasLocation: !!locationData });
        const response = await authAPI.register({
          name,
          email,
          password,
          userType: 'user',
          location: locationData
        });
        console.log('✅ Registration response:', response);

        if (response.success) {
          alert(`Welcome to NutriLink, ${response.data.user.name}!`);
          onLoginSuccess();
          onNavigate('user-dashboard');
        }
      }
    } catch (error: unknown) {
      console.error('❌ Authentication error:', error);
      const err = error as { response?: { data?: { message?: string } } };
      const errorMessage = err.response?.data?.message || 'Authentication failed. Please try again.';
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="flex">
        {/* Left Side - Features */}
        <div className="hidden lg:flex lg:w-1/2 p-12">
          <div className="w-full">
            <div className="mb-12">
              <h1 className="text-4xl font-bold mb-4" style={{ color: '#111827' }}>
                Join the Food Revolution
              </h1>
              <p className="text-xl text-gray-600">
                Access all features with one account. Donate food, find meals, scan nutrition labels, 
                and track your community impact.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                  <Package className="w-6 h-6" style={{ color: '#2F8F4E' }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#111827' }}>Flexible Food Sharing</h3>
                  <p className="text-gray-600">Donate when you have surplus, find food when you need it. No rigid roles - just community support.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#EFF6FF' }}>
                  <Scan className="w-6 h-6" style={{ color: '#3B82F6' }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#111827' }}>Smart Nutrition Scanner</h3>
                  <p className="text-gray-600">Use AI to instantly analyze food labels and get detailed nutrition information.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F3E8FF' }}>
                  <Users className="w-6 h-6" style={{ color: '#8B5CF6' }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#111827' }}>Track Your Impact</h3>
                  <p className="text-gray-600">See your contribution to reducing food waste and helping your community.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                  <Heart className="w-6 h-6" style={{ color: '#FF9F43' }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: '#111827' }}>All Features Included</h3>
                  <p className="text-gray-600">One account gives you access to everything - no limitations, no role restrictions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4 text-white" style={{ backgroundColor: '#3B82F6' }}>
                <Users className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
                {isLogin ? 'Welcome Back!' : 'Join Our Community'}
              </h2>
              <p className="text-gray-600">
                {isLogin ? 'Sign in to access all features' : 'Create your account to get started'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold mb-2" style={{ color: '#111827' }}>
                    Full Name
                  </label>
                  <div className="relative">
                    <Users className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                </div>
              )}

              {!isLogin && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-semibold" style={{ color: '#111827' }}>
                      Location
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
                  
                  <div className="space-y-3">
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        placeholder="Street Address"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        placeholder="City"
                        required
                      />
                      <input
                        type="text"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                        placeholder="State"
                        required
                      />
                    </div>

                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                      placeholder="Pincode"
                      required
                      pattern="[0-9]{5,6}"
                      title="Enter 5 or 6 digit pincode"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#111827' }}>
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2" style={{ color: '#111827' }}>
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl text-white font-semibold text-lg transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#3B82F6' }}
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing...</span>
                  </div>
                ) : (
                  isLogin ? 'Sign In' : 'Create Account'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm font-medium hover:underline"
                style={{ color: '#3B82F6' }}
              >
                {isLogin
                  ? "Don't have an account? Sign up"
                  : 'Already have an account? Sign in'}
              </button>
            </div>

            {/* Feature Highlights for Mobile */}
            <div className="lg:hidden mt-8 pt-8 border-t border-gray-200">
              <h3 className="font-semibold mb-4 text-center" style={{ color: '#111827' }}>
                What you'll get access to:
              </h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center">
                  <Package className="w-6 h-6 mx-auto mb-2" style={{ color: '#2F8F4E' }} />
                  <span className="text-gray-600">Share Food</span>
                </div>
                <div className="text-center">
                  <Heart className="w-6 h-6 mx-auto mb-2" style={{ color: '#FF9F43' }} />
                  <span className="text-gray-600">Find Meals</span>
                </div>
                <div className="text-center">
                  <Scan className="w-6 h-6 mx-auto mb-2" style={{ color: '#3B82F6' }} />
                  <span className="text-gray-600">Scan Food</span>
                </div>
                <div className="text-center">
                  <Users className="w-6 h-6 mx-auto mb-2" style={{ color: '#8B5CF6' }} />
                  <span className="text-gray-600">Track Impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}