import React, { useState } from 'react';
import { DemoStateProvider, useDemoState } from './store/DemoState';
import { Layout } from './components/Layout';
import { LoadingScreen } from './components/LoadingScreen';
import { LandingPage } from './pages/LandingPage';
import { Auth } from './pages/Auth';
import { BookingDashboard } from './pages/BookingDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [loadingComplete, setLoadingComplete] = useState(false);
  const { currentUser } = useDemoState();

  const handleNavigate = (page: string) => {
    // Protect routes
    if ((page === 'dashboard' || page === 'admin') && !currentUser) {
      setCurrentPage('auth');
      return;
    }
    
    if (page === 'admin' && currentUser?.role !== 'ADMIN') {
      setCurrentPage('dashboard');
      return;
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {!loadingComplete && <LoadingScreen onComplete={() => setLoadingComplete(true)} />}
      
      {loadingComplete && (
        <Layout currentPage={currentPage} onNavigate={handleNavigate}>
          {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
          {currentPage === 'auth' && <Auth onNavigate={handleNavigate} />}
          {currentPage === 'dashboard' && <BookingDashboard />}
          {currentPage === 'admin' && <AdminDashboard />}
        </Layout>
      )}
    </>
  );
};

function App() {
  return (
    <DemoStateProvider>
      <AppContent />
    </DemoStateProvider>
  );
}

export default App;
