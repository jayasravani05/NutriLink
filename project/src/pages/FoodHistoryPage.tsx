import { Calendar, TrendingUp, Award } from 'lucide-react';
import { SAMPLE_HISTORY, HistoryItem } from '../constants';

interface FoodHistoryPageProps {
  onNavigate: (page: string) => void;
}

export default function FoodHistoryPage({ onNavigate }: FoodHistoryPageProps) {
  const history: HistoryItem[] = SAMPLE_HISTORY;

  const getHealthScoreColor = (score: number) => {
    if (score >= 80) return '#2F8F4E';
    if (score >= 60) return '#FF9F43';
    return '#EF4444';
  };

  const getHealthScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Improvement';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const averageScore = Math.round(
    history.reduce((sum, item) => sum + (item.healthScore || 0), 0) / history.length
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
            Food History
          </h1>
          <p style={{ color: '#4B5563' }}>
            Track your scans and nutrition journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Calendar className="w-5 h-5" style={{ color: '#2F8F4E' }} />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>
              {history.length}
            </h3>
            <p className="text-sm" style={{ color: '#4B5563' }}>Total Scans</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                <TrendingUp className="w-5 h-5" style={{ color: '#FF9F43' }} />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>
              {averageScore}
            </h3>
            <p className="text-sm" style={{ color: '#4B5563' }}>Average Score</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Award className="w-5 h-5" style={{ color: '#2F8F4E' }} />
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-1" style={{ color: '#111827' }}>
              7
            </h3>
            <p className="text-sm" style={{ color: '#4B5563' }}>Day Streak</p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold" style={{ color: '#111827' }}>
            Recent Scans
          </h2>

          <div className="relative">
            <div className="absolute left-6 top-8 bottom-8 w-0.5" style={{ backgroundColor: '#E5E7EB' }} />

            <div className="space-y-6">
              {history.map((item, index) => (
                <div key={item.scanId} className="relative pl-16">
                  <div
                    className="absolute left-3 w-6 h-6 rounded-full border-4 border-white"
                    style={{ backgroundColor: getHealthScoreColor(item.healthScore || 0) }}
                  />

                  <div className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow">
                    <div className="flex flex-col md:flex-row justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <span className="text-sm font-medium" style={{ color: '#4B5563' }}>
                            {formatDate(item.date)}
                          </span>
                          <div
                            className="px-3 py-1 rounded-full text-xs font-semibold"
                            style={{
                              backgroundColor: `${getHealthScoreColor(item.healthScore || 0)}20`,
                              color: getHealthScoreColor(item.healthScore || 0)
                            }}
                          >
                            {getHealthScoreLabel(item.healthScore || 0)}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                          <div>
                            <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>
                              Calories
                            </p>
                            <p className="text-lg font-bold" style={{ color: '#111827' }}>
                              {item.nutrition.calories}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>
                              Carbs
                            </p>
                            <p className="text-lg font-bold" style={{ color: '#111827' }}>
                              {item.nutrition.carbs}g
                            </p>
                          </div>

                          <div>
                            <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>
                              Protein
                            </p>
                            <p className="text-lg font-bold" style={{ color: '#111827' }}>
                              {item.nutrition.protein}g
                            </p>
                          </div>

                          <div>
                            <p className="text-xs mb-1" style={{ color: '#9CA3AF' }}>
                              Fat
                            </p>
                            <p className="text-lg font-bold" style={{ color: '#111827' }}>
                              {item.nutrition.fat}g
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col justify-center items-center md:items-end">
                        <div className="relative w-20 h-20 mb-2">
                          <svg className="transform -rotate-90 w-20 h-20">
                            <circle
                              cx="40"
                              cy="40"
                              r="32"
                              stroke="#E5E7EB"
                              strokeWidth="8"
                              fill="none"
                            />
                            <circle
                              cx="40"
                              cy="40"
                              r="32"
                              stroke={getHealthScoreColor(item.healthScore || 0)}
                              strokeWidth="8"
                              fill="none"
                              strokeDasharray={`${2 * Math.PI * 32}`}
                              strokeDashoffset={`${2 * Math.PI * 32 * (1 - (item.healthScore || 0) / 100)}`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-lg font-bold" style={{ color: '#111827' }}>
                              {item.healthScore}
                            </span>
                          </div>
                        </div>
                        <button
                          className="text-sm font-medium hover:underline"
                          style={{ color: '#2F8F4E' }}
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4" style={{ color: '#111827' }}>
              Nutrition Insights
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl" style={{ backgroundColor: '#F0FDF4' }}>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-5 h-5" style={{ color: '#2F8F4E' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#111827' }}>
                      Improving Choices
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      Your health scores have improved by 15% this week
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl" style={{ backgroundColor: '#FFF7ED' }}>
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5" style={{ color: '#FF9F43' }} />
                  <div>
                    <p className="font-medium" style={{ color: '#111827' }}>
                      Watch Sugar Intake
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      Try to reduce sugar consumption in your next meals
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
