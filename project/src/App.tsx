import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HelpChat from './components/HelpChat';
import LandingPage from './pages/LandingPage';
import DonorDashboard from './pages/DonorDashboard';
import ReceiverDashboard from './pages/ReceiverDashboard';
import ScanPage from './pages/ScanPage';
import FoodHistoryPage from './pages/FoodHistoryPage';
import AdminMetrics from './pages/AdminMetrics';
import UserLoginPage from './pages/UserLoginPage';
import AdminLoginPage from './pages/AdminLoginPage';
import UserDashboard from './pages/UserDashboard';

type Page = 'landing' | 'user-login' | 'user-dashboard' | 'admin-login' | 'donor' | 'receiver' | 'scan' | 'history' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState<'user' | 'admin' | null>(null);

  const handleNavigate = (page: string) => {
    // Protected pages - require authentication
    const protectedPages = ['donor', 'receiver', 'scan', 'history', 'user-dashboard'];
    const adminPages = ['admin'];
    
    if (protectedPages.includes(page) && !isAuthenticated) {
      // Redirect to login if not authenticated
      setCurrentPage('user-login');
    } else if (adminPages.includes(page) && userType !== 'admin') {
      // Redirect to admin login if not admin
      setCurrentPage('admin-login');
    } else {
      setCurrentPage(page as Page);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUserLogin = () => {
    setIsAuthenticated(true);
    setUserType('user');
    setCurrentPage('user-dashboard');
  };

  const handleAdminLogin = () => {
    setIsAuthenticated(true);
    setUserType('admin');
    setCurrentPage('admin');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserType(null);
    setCurrentPage('landing');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={handleNavigate} />;
      case 'user-login':
        return <UserLoginPage onNavigate={handleNavigate} onLoginSuccess={handleUserLogin} />;
      case 'user-dashboard':
        return <UserDashboard onNavigate={handleNavigate} />;
      case 'admin-login':
        return <AdminLoginPage onNavigate={handleNavigate} onLoginSuccess={handleAdminLogin} />;
      case 'donor':
        return <DonorDashboard />;
      case 'receiver':
        return <ReceiverDashboard />;
      case 'scan':
        return <ScanPage onNavigate={handleNavigate} />;
      case 'history':
        return <FoodHistoryPage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminMetrics onNavigate={handleNavigate} />;
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onNavigate={handleNavigate} 
        currentPage={currentPage} 
        isAuthenticated={isAuthenticated}
        userType={userType}
        onLogout={handleLogout}
      />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <HelpChat />
    </div>
  );
}

export default App;
