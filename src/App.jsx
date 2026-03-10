import React, { useState, useEffect } from 'react';
import { HomePage } from './pages/HomePage';
import { FortuneTellingPage } from './pages/FortuneTellingPage';
import { RandomTeaPage } from './pages/RandomTeaPage';
import { RoastRecommendationPage } from './pages/RoastRecommendationPage';
import { PersonalityTestPage } from './pages/PersonalityTestPage';
import { TeaDetectivePage } from './pages/TeaDetectivePage';
import { ConfirmOrderPage } from './pages/ConfirmOrderPage';
import { WaitingGamePage } from './pages/WaitingGamePage';
import { storage } from './utils/helpers';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTea, setSelectedTea] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState('brendon');
  
  useEffect(() => {
    // 从本地存储加载角色选择
    const savedCharacter = storage.getSelectedCharacter();
    setSelectedCharacter(savedCharacter);
  }, []);
  
  const handleCharacterChange = (character) => {
    setSelectedCharacter(character);
    storage.setSelectedCharacter(character);
  };
  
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
          <HomePage 
            onNavigate={handleNavigate} 
            character={selectedCharacter}
            onCharacterChange={handleCharacterChange}
          />
        )}
        
        {currentPage === 'fortune' && (
          <FortuneTellingPage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'random' && (
          <RandomTeaPage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'roast' && (
          <RoastRecommendationPage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'personality' && (
          <PersonalityTestPage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'detective' && (
          <TeaDetectivePage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'waiting' && (
          <WaitingGamePage 
            character={selectedCharacter}
            onNavigate={handleNavigate} 
            onBack={handleBack} 
          />
        )}
        
        {currentPage === 'confirm' && (
          <ConfirmOrderPage 
            character={selectedCharacter}
            tea={selectedTea} 
            onBack={handleBack} 
            onNavigate={handleNavigate} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
