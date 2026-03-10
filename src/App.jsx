import React, { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { FortuneTellingPage } from './pages/FortuneTellingPage';
import { RandomTeaPage } from './pages/RandomTeaPage';
import { RoastRecommendationPage } from './pages/RoastRecommendationPage';
import { PersonalityTestPage } from './pages/PersonalityTestPage';
import { TeaDetectivePage } from './pages/TeaDetectivePage';
import { ConfirmOrderPage } from './pages/ConfirmOrderPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTea, setSelectedTea] = useState(null);
  
  const handleNavigate = (page, data = null) => {
    if (data) {
      setSelectedTea(data);
    }
    setCurrentPage(page);
  };
  
  const handleBack = () => {
    setCurrentPage('home');
    setSelectedTea(null);
  };
  
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: 0
    }}>
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflowY: 'auto',
        overscrollBehavior: 'contain'
      }}>
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} />
        )}
        
        {currentPage === 'fortune' && (
          <FortuneTellingPage onNavigate={handleNavigate} onBack={handleBack} />
        )}
        
        {currentPage === 'random' && (
          <RandomTeaPage onNavigate={handleNavigate} onBack={handleBack} />
        )}
        
        {currentPage === 'roast' && (
          <RoastRecommendationPage onNavigate={handleNavigate} onBack={handleBack} />
        )}
        
        {currentPage === 'personality' && (
          <PersonalityTestPage onNavigate={handleNavigate} onBack={handleBack} />
        )}
        
        {currentPage === 'detective' && (
          <TeaDetectivePage onNavigate={handleNavigate} onBack={handleBack} />
        )}
        
        {currentPage === 'confirm' && (
          <ConfirmOrderPage tea={selectedTea} onBack={handleBack} onNavigate={handleNavigate} />
        )}
      </div>
    </div>
  );
}

export default App;
