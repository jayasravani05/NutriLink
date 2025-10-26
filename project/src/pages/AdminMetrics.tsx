import { TrendingUp, Users, Package, DollarSign, Activity, AlertCircle } from 'lucide-react';

interface AdminMetricsProps {
  onNavigate: (page: string) => void;
}

export default function AdminMetrics({ onNavigate }: AdminMetricsProps) {
  const metrics = {
    totalMeals: 12487,
    totalDonations: 1834,
    activeUsers: 3891,
    wasteReduced: 8934,
    avgResponseTime: '2.3',
    completionRate: 94
  };

  const recentDonations = [
    { id: 'd1', donor: 'Restaurant ABC', meals: 50, status: 'completed', time: '2 hours ago' },
    { id: 'd2', donor: 'Hotel XYZ', meals: 25, status: 'in-progress', time: '4 hours ago' },
    { id: 'd3', donor: 'Cafe 123', meals: 15, status: 'completed', time: '6 hours ago' },
    { id: 'd4', donor: 'Bakery Fresh', meals: 30, status: 'pending', time: '8 hours ago' }
  ];

  const topDonors = [
    { name: 'Restaurant ABC', meals: 450, rank: 1 },
    { name: 'Hotel XYZ', meals: 380, rank: 2 },
    { name: 'Cafe 123', meals: 290, rank: 3 },
    { name: 'Bakery Fresh', meals: 245, rank: 4 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#2F8F4E';
      case 'in-progress':
        return '#FF9F43';
      case 'pending':
        return '#6B7280';
      default:
        return '#6B7280';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
            Admin Dashboard
          </h1>
          <p style={{ color: '#4B5563' }}>
            Monitor platform performance and key metrics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Package className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>+12%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.totalMeals.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Total Meals Donated
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              All time
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                <Activity className="w-6 h-6" style={{ color: '#FF9F43' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>+8%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.totalDonations.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Total Donations
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              All time
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Users className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>+15%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.activeUsers.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Active Users
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              This month
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <DollarSign className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>+20%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.wasteReduced.toLocaleString()} kg
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Waste Reduced
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Environmental impact
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                <Activity className="w-6 h-6" style={{ color: '#FF9F43' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>-5%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.avgResponseTime}h
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Avg Response Time
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Pickup to completion
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <TrendingUp className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                <TrendingUp className="w-4 h-4" />
                <span>+3%</span>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {metrics.completionRate}%
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Completion Rate
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Successful donations
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: '#111827' }}>
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentDonations.map((donation) => (
                <div
                  key={donation.id}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors"
                  style={{ backgroundColor: '#F6F7F9' }}
                >
                  <div className="flex-1">
                    <p className="font-semibold mb-1" style={{ color: '#111827' }}>
                      {donation.donor}
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      {donation.meals} meals • {donation.time}
                    </p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ backgroundColor: getStatusColor(donation.status) }}
                  >
                    {donation.status}
                  </span>
                </div>
              ))}
            </div>
            <button
              className="w-full mt-4 py-3 rounded-xl text-sm font-medium transition-colors"
              style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
            >
              View All Activity
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-6" style={{ color: '#111827' }}>
              Top Donors
            </h2>
            <div className="space-y-4">
              {topDonors.map((donor) => (
                <div
                  key={donor.rank}
                  className="flex items-center space-x-4 p-4 rounded-xl"
                  style={{ backgroundColor: '#F6F7F9' }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                    style={{
                      backgroundColor: donor.rank === 1 ? '#FF9F43' : '#2F8F4E'
                    }}
                  >
                    {donor.rank}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold" style={{ color: '#111827' }}>
                      {donor.name}
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      {donor.meals} meals donated
                    </p>
                  </div>
                  <TrendingUp className="w-5 h-5" style={{ color: '#2F8F4E' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-6" style={{ color: '#111827' }}>
            Platform Health
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: '#4B5563' }}>
                  System Uptime
                </span>
                <span className="text-sm font-bold" style={{ color: '#2F8F4E' }}>
                  99.8%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ backgroundColor: '#2F8F4E', width: '99.8%' }}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium" style={{ color: '#4B5563' }}>
                  User Satisfaction
                </span>
                <span className="text-sm font-bold" style={{ color: '#2F8F4E' }}>
                  4.8/5.0
                </span>
              </div>
              <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ backgroundColor: '#2F8F4E', width: '96%' }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-xl border-l-4 flex items-start space-x-3" style={{ backgroundColor: '#F0FDF4', borderColor: '#2F8F4E' }}>
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#2F8F4E' }} />
            <div>
              <p className="font-semibold mb-1" style={{ color: '#111827' }}>
                All Systems Operational
              </p>
              <p className="text-sm" style={{ color: '#4B5563' }}>
                Platform is running smoothly with no reported issues
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
