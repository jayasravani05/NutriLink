import { Heart, Package, Scan, TrendingUp, MapPin, Clock, Award, Target, Sparkles, Users, ArrowRight } from 'lucide-react';

interface UserDashboardProps {
  onNavigate: (page: string) => void;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const userStats = {
    mealsDonated: 15,
    mealsReceived: 8,
    scansCompleted: 42,
    impactScore: 156,
    co2Saved: 34,
    peopleHelped: 12
  };

  const recentActivity = [
    { id: 1, type: 'donation', title: 'Donated 5 meals', location: 'Downtown Food Bank', time: '2 hours ago', icon: Package },
    { id: 2, type: 'scan', title: 'Scanned nutrition label', item: 'Organic Yogurt', time: '1 day ago', icon: Scan },
    { id: 3, type: 'received', title: 'Received fresh vegetables', location: 'Community Center', time: '3 days ago', icon: Heart },
    { id: 4, type: 'donation', title: 'Shared bakery items', location: 'Local Shelter', time: '5 days ago', icon: Package },
  ];

  const achievements = [
    { title: 'First Donation', description: 'Made your first food donation', earned: true },
    { title: 'Scanner Pro', description: 'Scanned 25+ food items', earned: true },
    { title: 'Community Hero', description: 'Helped 10+ people', earned: true },
    { title: 'Sustainability Star', description: 'Save 50kg of CO', earned: false },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Beautiful Hero Card with Glassmorphism */}
        <div className="relative overflow-hidden rounded-3xl mb-8 shadow-2xl">
          {/* Multi-layer gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500"></div>
          
          {/* Decorative floating circles */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-10 rounded-full -ml-48 -mt-48"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mb-32"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-white opacity-10 rounded-full"></div>
          
          <div className="relative z-10 p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex-1">
                {/* Sparkles icon in glassmorphism container */}
                <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-xl">
                  <Sparkles className="w-8 h-8 text-yellow-300" />
                </div>
                
                {/* Welcome badge */}
                <span className="inline-block px-4 py-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
                  Welcome back!
                </span>
                
                <h1 className="text-4xl md:text-5xl font-bold mb-3">Your Impact Dashboard</h1>
                <p className="text-purple-100 text-lg md:text-xl max-w-2xl">
                  You're making a real difference in the community. Track your journey and see your positive impact grow!
                </p>
              </div>
              
              {/* Impact Score Card with Glassmorphism */}
              <div className="mt-8 md:mt-0 md:ml-8">
                <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20 shadow-2xl text-center min-w-[200px]">
                  <Award className="w-12 h-12 mx-auto mb-3 text-yellow-300" />
                  <div className="text-6xl font-bold mb-2">{userStats.impactScore}</div>
                  <div className="text-purple-200 font-medium text-lg">Impact Score</div>
                  <div className="mt-3 pt-3 border-t border-white border-opacity-20">
                    <p className="text-sm text-purple-100">Keep up the amazing work!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#F0FDF4' }}>
              <Package className="w-5 h-5" style={{ color: '#2F8F4E' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>{userStats.mealsDonated}</div>
            <div className="text-xs text-gray-600">Meals Donated</div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#FFF7ED' }}>
              <Heart className="w-5 h-5" style={{ color: '#FF9F43' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>{userStats.mealsReceived}</div>
            <div className="text-xs text-gray-600">Meals Received</div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#EFF6FF' }}>
              <Scan className="w-5 h-5" style={{ color: '#3B82F6' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>{userStats.scansCompleted}</div>
            <div className="text-xs text-gray-600">Food Scans</div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#F0FDF4' }}>
              <TrendingUp className="w-5 h-5" style={{ color: '#2F8F4E' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>{userStats.co2Saved}kg</div>
            <div className="text-xs text-gray-600">CO Saved</div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#FFF7ED' }}>
              <Target className="w-5 h-5" style={{ color: '#FF9F43' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>{userStats.peopleHelped}</div>
            <div className="text-xs text-gray-600">People Helped</div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: '#F3E8FF' }}>
              <Award className="w-5 h-5" style={{ color: '#8B5CF6' }} />
            </div>
            <div className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>3</div>
            <div className="text-xs text-gray-600">Achievements</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6" style={{ color: '#111827' }}>
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: activity.type === 'donation' ? '#F0FDF4' :
                                    activity.type === 'scan' ? '#EFF6FF' : '#FFF7ED'
                    }}
                  >
                    <activity.icon
                      className="w-5 h-5"
                      style={{
                        color: activity.type === 'donation' ? '#2F8F4E' :
                              activity.type === 'scan' ? '#3B82F6' : '#FF9F43'
                      }}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{activity.title}</p>
                    <div className="flex items-center space-x-2 mt-1 text-sm text-gray-600">
                      {activity.location && (
                        <>
                          <MapPin className="w-3 h-3" />
                          <span>{activity.location}</span>
                        </>
                      )}
                      {activity.item && (
                        <span className="text-gray-500">{activity.item}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => onNavigate('history')}
              className="w-full mt-4 py-3 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2"
              style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
            >
              <span>View Full History</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-6" style={{ color: '#111827' }}>
              Achievements
            </h2>
            <div className="space-y-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-xl border-2 ${
                    achievement.earned
                      ? 'border-purple-200 bg-purple-50'
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        achievement.earned ? 'bg-purple-600' : 'bg-gray-400'
                      }`}
                    >
                      <Award className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900">
                        {achievement.title}
                      </h3>
                      <p className="text-xs text-gray-600 mt-1">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Users className="w-5 h-5" style={{ color: '#3B82F6' }} />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#111827' }}>
                Quick Tip
              </h3>
              <p className="text-gray-700">
                Use the navigation menu to donate food, find available meals, scan nutrition labels, 
                or view your complete history. Your dashboard shows your real-time impact on the community!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
