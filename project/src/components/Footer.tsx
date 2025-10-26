import { Heart, Mail, MapPin, Phone } from 'lucide-react';
import { NutriLinkLogo } from './NutriLinkLogo';

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <NutriLinkLogo />
              <span className="ml-2 text-xl font-bold" style={{ color: '#111827' }}>
                NutriLink
              </span>
            </div>
            <p className="text-sm mb-4" style={{ color: '#4B5563' }}>
              Connecting communities to reduce food waste and improve nutrition.
              Join us in making a sustainable impact.
            </p>
            <div className="flex items-center space-x-2 text-sm" style={{ color: '#4B5563' }}>
              <span>Made with</span>
              <Heart className="w-4 h-4" style={{ color: '#FF9F43' }} />
              <span>for a better tomorrow</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: '#111827' }}>
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm" style={{ color: '#4B5563' }}>
              <li>
                <a href="#about" className="hover:underline">About Us</a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:underline">How It Works</a>
              </li>
              <li>
                <a href="#partners" className="hover:underline">Partners</a>
              </li>
              <li>
                <a href="#faq" className="hover:underline">FAQ</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" style={{ color: '#111827' }}>
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm" style={{ color: '#4B5563' }}>
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Bangalore, Karnataka, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@nutrilink.org</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm" style={{ color: '#4B5563' }}>
          <p>&copy; 2025 NutriLink. All rights reserved. Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
