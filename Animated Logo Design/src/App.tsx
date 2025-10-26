import { NutriLinkLogo } from "./components/NutriLinkLogo";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50/50 flex items-center justify-center p-8">
      <div className="text-center space-y-8">
        {/* Main Logo */}
        <NutriLinkLogo />
        
        {/* Mission Statement */}
        <div className="max-w-2xl mx-auto space-y-4 text-gray-700">
          <h2 className="text-green-700">
            Our Mission
          </h2>
          <p className="text-gray-600">
            NutriLink bridges the gap between food surplus and food scarcity. 
            We empower communities to donate, discover, and make informed nutritional 
            choices through our smart calorie scanner technology.
          </p>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3 justify-center max-w-xl mx-auto">
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-200">
            🍎 Food Donation
          </div>
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-200">
            🔍 Find Food Near You
          </div>
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-200">
            📊 Calorie Scanner
          </div>
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-200">
            🌱 Fight Food Waste
          </div>
          <div className="px-4 py-2 bg-green-100 text-green-700 rounded-full border border-green-200">
            ❤️ End Hunger
          </div>
        </div>
      </div>
    </div>
  );
}
