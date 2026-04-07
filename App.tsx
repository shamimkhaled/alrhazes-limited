import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';
import { ContactPage } from './pages/ContactPage';
import { PageView } from './types';

function App() {
  const [currentView, setCurrentView] = useState<PageView>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onNavigate={setCurrentView} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentView} />;
      case 'services':
        return <ServicesPage onNavigate={setCurrentView} />;
      case 'work':
        return <WorkPage onNavigate={setCurrentView} />;
      case 'insights':
        // Reuse WorkPage which contains insights for now, or create dedicated page
        return <WorkPage onNavigate={setCurrentView} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {renderView()}
    </Layout>
  );
}

export default App;