import { useState } from 'react';
import { Shield, Mail, Lock, Eye, EyeOff, ArrowLeft, CheckCircle } from 'lucide-react';

interface AdminLoginPageProps {
  onNavigate: (page: string) => void;
  onLoginSuccess: () => void;
}

export default function AdminLoginPage({ onNavigate, onLoginSuccess }: AdminLoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate admin authentication
    setTimeout(() => {
      if (email === 'admin@nutrilink.com' && password === 'admin123') {
        onLoginSuccess();
        onNavigate('admin');
      } else {
        alert('Invalid admin credentials. Use admin@nutrilink.com / admin123');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#0F172A' }}>
      {/* Left Side - Admin Features */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Beautiful gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-slate-800 to-slate-900"></div>
        
        {/* Decorative floating circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -ml-32 -mb-32"></div>
        <div className="absolute top-1/3 left-1/4 w-48 h-48 bg-white opacity-5 rounded-full"></div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 text-white">
          <div className="mb-12">
            {/* Shield icon in glassmorphism container */}
            <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 shadow-2xl">
              <Shield className="w-10 h-10" />
            </div>
            
            {/* Badge */}
            <span className="inline-block px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              Secure Admin Portal
            </span>
            
            <h1 className="text-5xl font-bold mb-4">
              Admin Control Center
            </h1>
            <p className="text-xl text-indigo-100">
              Monitor, manage, and optimize NutriLink platform operations with powerful admin tools
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-500 bg-opacity-30 flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-lg">Real-time Analytics</h3>
                <p className="text-indigo-200 text-sm">Track donations, user activity, and platform metrics in real-time</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-500 bg-opacity-30 flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-lg">User Management</h3>
                <p className="text-indigo-200 text-sm">Manage user accounts, permissions, and support requests</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl">
              <div className="w-10 h-10 rounded-full flex items-center justify-center bg-green-500 bg-opacity-30 flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-green-300" />
              </div>
              <div>
                <h3 className="font-semibold mb-1 text-lg">System Health</h3>
                <p className="text-indigo-200 text-sm">Monitor system performance, uptime, and security alerts</p>
              </div>
            </div>
          </div>

          {/* Stats card */}
          <div className="mt-8 p-6 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl border border-white border-opacity-20 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-200 text-sm mb-1">System Status</p>
                <p className="text-2xl font-bold">All Systems Operational</p>
              </div>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8" style={{ backgroundColor: '#F8FAFC' }}>
        <div className="w-full max-w-md">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-4" style={{ backgroundColor: '#1E293B' }}>
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-2" style={{ color: '#1E293B' }}>
              Admin Access
            </h2>
            <p className="text-gray-600">
              Secure login for platform administrators
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1E293B' }}>
                Admin Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
                  placeholder="admin@nutrilink.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: '#1E293B' }}>
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all"
                  placeholder="Enter admin password"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 focus:ring-slate-500"
                />
                <span className="text-sm text-gray-600">Remember this device</span>
              </label>
              <button
                type="button"
                className="text-sm font-medium hover:underline"
                style={{ color: '#1E293B' }}
              >
                Reset Password
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl text-white font-semibold text-lg transition-all hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#1E293B' }}
            >
              {loading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </div>
              ) : (
                'Access Admin Dashboard'
              )}
            </button>
          </form>

          <div className="mt-8 p-4 rounded-xl border-l-4" style={{ backgroundColor: '#FEF3C7', borderColor: '#F59E0B' }}>
            <p className="text-sm text-gray-700">
              <strong>Demo Credentials:</strong><br />
              Email: admin@nutrilink.com<br />
              Password: admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}