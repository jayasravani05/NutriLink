import { MapPin } from 'lucide-react';
import { Donation } from '../constants';

interface MapViewProps {
  donations: Donation[];
  onSelectDonation: (donation: Donation) => void;
}

export default function MapView({ donations, onSelectDonation }: MapViewProps) {
  return (
    <div className="relative w-full h-[500px] rounded-2xl overflow-hidden bg-gray-200">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative w-full h-full">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(to bottom, #E5E7EB 1px, transparent 1px), linear-gradient(to right, #E5E7EB 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />

          {donations.map((donation, index) => {
            const left = 20 + (index * 25) % 60;
            const top = 30 + (index * 15) % 40;

            return (
              <button
                key={donation.id}
                onClick={() => onSelectDonation(donation)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-125 group"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg" style={{ backgroundColor: '#2F8F4E' }}>
                    <MapPin className="w-6 h-6" />
                  </div>

                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-white rounded-xl shadow-xl p-3 whitespace-nowrap">
                      <p className="text-sm font-semibold" style={{ color: '#111827' }}>
                        {donation.title}
                      </p>
                      <p className="text-xs" style={{ color: '#4B5563' }}>
                        {donation.qty} meals • {donation.distanceKm} km
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg p-3">
        <p className="text-xs font-medium" style={{ color: '#4B5563' }}>
          {donations.length} donations nearby
        </p>
      </div>

      <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg p-3 text-xs" style={{ color: '#4B5563' }}>
        <p className="font-medium">Interactive Map</p>
        <p className="text-xs opacity-75">Click pins to view details</p>
      </div>
    </div>
  );
}
