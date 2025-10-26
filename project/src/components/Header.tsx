import { useState } from 'react';
import { Menu, X, User, LogOut } from 'lucide-react';
import { NutriLinkLogo } from './NutriLinkLogo';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isAuthenticated: boolean;
  userType: 'user' | 'admin' | null;
  onLogout: () => void;
}

export default function Header({ onNavigate, currentPage, isAuthenticated, userType, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const getNavItems = () => {
    const baseItems = [
      { label: 'Home', page: 'landing' }
    ];

    // Show these items to everyone, but they require login to access
    const userItems = [
      { label: 'Dashboard', page: 'user-dashboard' },
      { label: 'Donate Food', page: 'donor' },
      { label: 'Find Food', page: 'receiver' },
      { label: 'Scan Food', page: 'scan' },
      { label: 'History', page: 'history' }
    ];

    // Only show Admin link if user is admin
    if (userType === 'admin') {
      return [...baseItems, ...userItems, { label: 'Admin', page: 'admin' }];
    }

    return [...baseItems, ...userItems];
  };

  const getUserDisplayName = () => {
    return userType === 'admin' ? 'Admin' : 'Community Member';
  };

  const navItems = getNavItems();

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className="flex items-center cursor-pointer"
              onClick={() => onNavigate(isAuthenticated ? 'user-dashboard' : 'landing')}
            >
              <NutriLinkLogo />
              <span className="ml-2 text-xl font-bold" style={{ color: '#111827' }}>
                NutriLink
              </span>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`text-sm font-medium transition-colors ${
                    currentPage === item.page
                      ? 'font-semibold'
                      : 'hover:opacity-70'
                  }`}
                  style={{
                    color: currentPage === item.page ? '#2F8F4E' : '#4B5563'
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <div className={`flex items-center space-x-2 px-3 py-2 rounded-full ${
                    userType === 'admin' ? 'bg-slate-100' : 'bg-blue-100'
                  }`}>
                    <User className="w-4 h-4" style={{ 
                      color: userType === 'admin' ? '#1E293B' : '#3B82F6' 
                    }} />
                    <span className="text-sm font-medium" style={{ color: '#111827' }}>
                      {getUserDisplayName()}
                    </span>
                  </div>
                  <button
                    onClick={onLogout}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full transition-colors"
                    style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : currentPage !== 'landing' ? (
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => onNavigate('user-login')}
                    className="px-6 py-2 rounded-full text-white font-medium transition-transform hover:scale-105"
                    style={{ backgroundColor: '#2F8F4E' }}
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onNavigate('admin-login')}
                    className="px-4 py-2 rounded-full font-medium transition-colors border"
                    style={{ 
                      backgroundColor: 'white', 
                      color: '#1E293B', 
                      borderColor: '#1E293B' 
                    }}
                  >
                    Admin
                  </button>
                </div>
              ) : null}
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" style={{ color: '#111827' }} />
              ) : (
                <Menu className="w-6 h-6" style={{ color: '#111827' }} />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    onNavigate(item.page);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded-xl transition-colors ${
                    currentPage === item.page ? 'font-semibold' : ''
                  }`}
                  style={{
                    backgroundColor: currentPage === item.page ? '#F6F7F9' : 'transparent',
                    color: currentPage === item.page ? '#2F8F4E' : '#4B5563'
                  }}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 border-t">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 px-4 py-2">
                      <User className="w-4 h-4" style={{ 
                        color: userType === 'admin' ? '#1E293B' : '#3B82F6' 
                      }} />
                      <span className="text-sm font-medium">{getUserDisplayName()}</span>
                    </div>
                    <button
                      onClick={() => {
                        onLogout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center space-x-2 px-4 py-2 rounded-xl"
                      style={{ backgroundColor: '#F3F4F6', color: '#4B5563' }}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        onNavigate('user-login');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 rounded-xl text-white font-medium"
                      style={{ backgroundColor: '#2F8F4E' }}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        onNavigate('admin-login');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 rounded-xl font-medium border"
                      style={{ 
                        backgroundColor: 'white', 
                        color: '#1E293B', 
                        borderColor: '#1E293B' 
                      }}
                    >
                      Admin Login
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
