import { TrendingUp, Users, Package, ArrowRight } from 'lucide-react';

interface LandingPageProps {
  onNavigate: (page: string) => void;
  kpiData?: {
    mealsSaved: number;
    donationsToday: number;
    usersActive: number;
  };
}

export default function LandingPage({ onNavigate, kpiData = {
  mealsSaved: 12487,
  donationsToday: 234,
  usersActive: 3891
} }: LandingPageProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full" style={{ backgroundColor: '#2F8F4E' }} />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full" style={{ backgroundColor: '#FF9F43' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ color: '#111827' }}>
              NutriLink — Connect. Conserve.{' '}
              <span style={{ color: '#2F8F4E' }}>Consume Smartly.</span>
            </h1>
            <p className="text-lg sm:text-xl mb-10" style={{ color: '#4B5563' }}>
              Bridge the gap between food surplus and need. Scan, share, and sustain
              a healthier community with every meal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('donor')}
                className="px-8 py-4 rounded-full text-white font-semibold text-lg transition-transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                style={{ backgroundColor: '#2F8F4E' }}
              >
                <span>Donate Food</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onNavigate('scan')}
                className="px-8 py-4 rounded-full font-semibold text-lg transition-transform hover:scale-105 shadow-lg border-2"
                style={{ backgroundColor: 'white', color: '#2F8F4E', borderColor: '#2F8F4E' }}
              >
                Scan Food
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Package className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <TrendingUp className="w-5 h-5" style={{ color: '#2F8F4E' }} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {kpiData.mealsSaved.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Total Meals Saved
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Since launch
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                <TrendingUp className="w-6 h-6" style={{ color: '#FF9F43' }} />
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFF7ED' }}>
                <TrendingUp className="w-5 h-5" style={{ color: '#FF9F43' }} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {kpiData.donationsToday.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Donations Today
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Active right now
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <Users className="w-6 h-6" style={{ color: '#2F8F4E' }} />
              </div>
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                <TrendingUp className="w-5 h-5" style={{ color: '#2F8F4E' }} />
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
              {kpiData.usersActive.toLocaleString()}
            </h3>
            <p className="text-sm font-medium" style={{ color: '#4B5563' }}>
              Users Active
            </p>
            <p className="text-xs mt-1" style={{ color: '#9CA3AF' }}>
              Community members
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: '#111827' }}>
            How It Works
          </h2>
          <p className="text-lg" style={{ color: '#4B5563' }}>
            Three simple steps to make a difference
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#2F8F4E' }}>
              1
            </div>
            <h3 className="text-xl font-semibold mb-3" style={{ color: '#111827' }}>
              Share Food
            </h3>
            <p style={{ color: '#4B5563' }}>
              Have excess food? List it on our platform and connect with those in need
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#FF9F43' }}>
              2
            </div>
            <h3 className="text-xl font-semibold mb-3" style={{ color: '#111827' }}>
              Scan & Learn
            </h3>
            <p style={{ color: '#4B5563' }}>
              Use our AI scanner to understand nutrition and make informed choices
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold" style={{ backgroundColor: '#2F8F4E' }}>
              3
            </div>
            <h3 className="text-xl font-semibold mb-3" style={{ color: '#111827' }}>
              Make Impact
            </h3>
            <p style={{ color: '#4B5563' }}>
              Track your contributions and see the real-world impact you're making
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
