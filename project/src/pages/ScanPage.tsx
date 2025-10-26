import { useState } from 'react';
import { Upload, Camera, AlertTriangle, TrendingDown, TrendingUp, Sparkles } from 'lucide-react';
import { SAMPLE_SCAN_RESPONSE, ScanResponse } from '../constants';

interface ScanPageProps {
  onNavigate: (page: string) => void;
}

export default function ScanPage({ onNavigate }: ScanPageProps) {
  const [scanResult, setScanResult] = useState<ScanResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        simulateScan();
      };
      reader.readAsDataURL(file);
    }
  };

  const simulateScan = () => {
    setLoading(true);
    setTimeout(() => {
      setScanResult(SAMPLE_SCAN_RESPONSE);
      setLoading(false);
    }, 2000);
  };

  const handleSaveToHistory = () => {
    alert('Scan saved to your history!');
    onNavigate('history');
  };

  const getNutritionColor = (value: number, type: string) => {
    if (type === 'sugar' && value > 25) return '#EF4444';
    if (type === 'sodium' && value > 300) return '#EF4444';
    if (type === 'calories' && value > 400) return '#FF9F43';
    return '#2F8F4E';
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F6F7F9' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
            Food Scanner
          </h1>
          <p style={{ color: '#4B5563' }}>
            Upload an image to analyze nutrition and get health insights
          </p>
        </div>

        {!scanResult ? (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="border-2 border-dashed rounded-2xl p-12 text-center transition-colors hover:border-gray-400 cursor-pointer" style={{ borderColor: '#D1D5DB' }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#F0FDF4' }}>
                  <Upload className="w-10 h-10" style={{ color: '#2F8F4E' }} />
                </div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '#111827' }}>
                  Upload Food Image
                </h3>
                <p className="text-sm mb-4" style={{ color: '#4B5563' }}>
                  Drag and drop or click to browse
                </p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>
                  PNG, JPG up to 10MB
                </p>
              </label>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                className="flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-colors"
                style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
              >
                <Camera className="w-5 h-5" />
                <span>Use Camera</span>
              </button>
            </div>

            {loading && (
              <div className="mt-8 text-center">
                <div className="inline-block w-12 h-12 border-4 border-gray-200 border-t-green-500 rounded-full animate-spin" />
                <p className="mt-4 font-medium" style={{ color: '#4B5563' }}>
                  Analyzing your food...
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {imagePreview && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <img
                  src={imagePreview}
                  alt="Scanned food"
                  className="w-full h-64 object-cover rounded-xl"
                />
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4" style={{ color: '#111827' }}>
                Ingredients Detected
              </h2>
              <div className="flex flex-wrap gap-2">
                {scanResult.ingredients.map((ingredient, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 rounded-full text-sm font-medium"
                    style={{ backgroundColor: '#F0FDF4', color: '#2F8F4E' }}
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold" style={{ color: '#111827' }}>
                  Nutrition Summary
                </h2>
                <div className="flex items-center space-x-2 px-3 py-1 rounded-full" style={{ backgroundColor: '#F0FDF4' }}>
                  <Sparkles className="w-4 h-4" style={{ color: '#2F8F4E' }} />
                  <span className="text-sm font-medium" style={{ color: '#2F8F4E' }}>
                    AI Analyzed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Calories
                  </p>
                  <p className="text-2xl font-bold" style={{ color: getNutritionColor(scanResult.nutrition.calories, 'calories') }}>
                    {scanResult.nutrition.calories}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>kcal</p>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Carbs
                  </p>
                  <p className="text-2xl font-bold" style={{ color: '#111827' }}>
                    {scanResult.nutrition.carbs}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>grams</p>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Protein
                  </p>
                  <p className="text-2xl font-bold" style={{ color: '#111827' }}>
                    {scanResult.nutrition.protein}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>grams</p>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Fat
                  </p>
                  <p className="text-2xl font-bold" style={{ color: '#111827' }}>
                    {scanResult.nutrition.fat}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>grams</p>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Sugar
                  </p>
                  <p className="text-2xl font-bold" style={{ color: getNutritionColor(scanResult.nutrition.sugar, 'sugar') }}>
                    {scanResult.nutrition.sugar}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>grams</p>
                </div>

                <div className="p-4 rounded-xl" style={{ backgroundColor: '#F6F7F9' }}>
                  <p className="text-sm mb-1" style={{ color: '#4B5563' }}>
                    Sodium
                  </p>
                  <p className="text-2xl font-bold" style={{ color: getNutritionColor(scanResult.nutrition.sodium_mg, 'sodium') }}>
                    {scanResult.nutrition.sodium_mg}
                  </p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>mg</p>
                </div>
              </div>
            </div>

            {scanResult.health_alerts.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertTriangle className="w-5 h-5" style={{ color: '#FF9F43' }} />
                  <h2 className="text-xl font-semibold" style={{ color: '#111827' }}>
                    Health Alerts
                  </h2>
                </div>
                <div className="space-y-3">
                  {scanResult.health_alerts.map((alert, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border-l-4 flex items-start space-x-3"
                      style={{ backgroundColor: '#FFF7ED', borderColor: '#FF9F43' }}
                    >
                      <TrendingUp className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#FF9F43' }} />
                      <p className="text-sm" style={{ color: '#111827' }}>
                        {alert}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4" style={{ color: '#111827' }}>
                Healthier Alternatives
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border flex items-center justify-between" style={{ borderColor: '#E5E7EB' }}>
                  <div>
                    <p className="font-semibold mb-1" style={{ color: '#111827' }}>
                      Whole wheat cookies
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      30% less sugar, more fiber
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                    <TrendingDown className="w-4 h-4" />
                    <span>Better</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl border flex items-center justify-between" style={{ borderColor: '#E5E7EB' }}>
                  <div>
                    <p className="font-semibold mb-1" style={{ color: '#111827' }}>
                      Oat energy bars
                    </p>
                    <p className="text-sm" style={{ color: '#4B5563' }}>
                      Natural sweeteners, high protein
                    </p>
                  </div>
                  <div className="flex items-center space-x-1 text-sm font-medium" style={{ color: '#2F8F4E' }}>
                    <TrendingDown className="w-4 h-4" />
                    <span>Better</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleSaveToHistory}
                className="flex-1 px-6 py-4 rounded-full text-white font-semibold transition-transform hover:scale-105"
                style={{ backgroundColor: '#2F8F4E' }}
              >
                Save to History
              </button>
              <button
                onClick={() => setScanResult(null)}
                className="flex-1 px-6 py-4 rounded-full font-semibold transition-colors"
                style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
              >
                Scan Another
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
