import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { brendonCopy } from '../data/brendon';
import { teaMenu } from '../data/teas';
import { RainbowLoader, pageVariants, containerVariants, itemVariants } from '../components/Animations';

export function RoastRecommendationPage({ onNavigate, onBack, character = 'brendon' }) {
  const [stage, setStage] = useState('select'); // select, loading, result
  const [selectedMood, setSelectedMood] = useState(null);
  const [result, setResult] = useState(null);
  
  const moods = [
    '刚下课',
    '刚加班',
    '刚失恋',
    '熬夜打游戏'
  ];
  
  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    setStage('loading');
    
    setTimeout(() => {
      const roastData = brendonCopy.roastCopy[mood];
      const recommended = teaMenu.find(tea => tea.name === roastData.tea) || teaMenu[0];
      
      setResult({
        mood,
        copy: roastData.copy,
        tea: roastData.tea,
        reason: roastData.reason,
        teaObj: recommended
      });
      
      setStage('result');
    }, 1500);
  };

  if (stage === 'result' && result) {
    return (
      <motion.div 
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          width: '100%',
          height: '100vh',
          background: 'linear-gradient(135deg, #ffd200 0%, #ffb700 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          overflow: 'hidden'
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            textAlign: 'center',
            maxWidth: '700px'
          }}
        >
          <motion.div style={{ fontSize: '120px', marginBottom: '30px' }}>
            {result.teaObj.emoji}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              fontSize: '24px',
              color: '#333',
              fontStyle: 'italic',
              marginBottom: '25px',
              lineHeight: '1.8',
              fontWeight: '500'
            }}
          >
            "{result.copy}"
          </motion.p>

          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            {result.tea}
          </h1>

          <p style={{
            fontSize: '18px',
            color: '#333',
            marginBottom: '50px',
            opacity: 0.8,
            lineHeight: '1.8'
          }}>
            {result.reason}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => onNavigate('confirm', result.teaObj)}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                接受吐槽 😅
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="secondary"
                onClick={() => setStage('select')}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                重新选择
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <motion.button
          onClick={onBack}
          style={{
            position: 'absolute',
            bottom: '40px',
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            color: '#333',
            padding: '12px 24px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
          whileHover={{ background: 'rgba(255, 255, 255, 0.3)' }}
        >
          ← 返回首页
        </motion.button>
      </motion.div>
    );
  }

  if (stage === 'loading') {
    return (
      <motion.div 
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        style={{
          width: '100%',
          height: '100vh',
          background: 'linear-gradient(135deg, #ffd200 0%, #ffb700 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px'
        }}
      >
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            fontSize: '18px',
            color: '#333',
            marginBottom: '50px',
            fontWeight: '500'
          }}
        >
          Brendon正在毒舌中...
        </motion.p>
        <RainbowLoader size={150} />
        <motion.div style={{ marginTop: '80px' }}>
          <BrendonCharacter character={character} expression="smirk" size="lg" animate={true} />
        </motion.div>
        <motion.button
          onClick={onBack}
          style={{
            position: 'absolute',
            bottom: '40px',
            background: 'rgba(255, 255, 255, 0.2)',
            border: 'none',
            color: '#333',
            padding: '12px 24px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s'
          }}
          whileHover={{ background: 'rgba(255, 255, 255, 0.3)' }}
        >
          ← 返回首页
        </motion.button>
      </motion.div>
    );
  }
  
  return (
    <motion.div 
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{
        width: '100%',
        height: '100vh',
        background: 'linear-gradient(135deg, #ffd200 0%, #ffb700 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px',
        overflow: 'hidden'
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          textAlign: 'center',
          maxWidth: '700px'
        }}
      >
        <h1 style={{
          fontSize: '56px',
          fontWeight: '900',
          color: '#333',
          marginBottom: '20px',
          textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
        }}>
          👃 毒舌推荐
        </h1>

        <p style={{
          fontSize: '20px',
          color: '#333',
          marginBottom: '50px',
          opacity: 0.8
        }}>
          你现在什么状态？Brendon来给你毒舌推荐
        </p>

        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '20px',
            marginBottom: '60px'
          }}
        >
          {moods.map((mood, idx) => (
            <motion.button
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSelectMood(mood)}
              style={{
                padding: '30px',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '20px',
                fontSize: '18px',
                fontWeight: 'bold',
                color: '#333',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textAlign: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
              }}
            >
              {mood}
            </motion.button>
          ))}
        </motion.div>

        <motion.div>
          <BrendonCharacter character={character} expression="smirk" size="lg" animate={true} />
          <p style={{
            fontSize: '18px',
            color: '#333',
            marginTop: '20px',
            fontWeight: '500'
          }}>
            😏 说吧，你怎么了...
          </p>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={onBack}
        style={{
          position: 'absolute',
          bottom: '40px',
          background: 'rgba(255, 255, 255, 0.2)',
          border: 'none',
          color: '#333',
          padding: '12px 24px',
          borderRadius: '50px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          transition: 'all 0.3s'
        }}
        whileHover={{ background: 'rgba(255, 255, 255, 0.3)' }}
      >
        ← 返回首页
      </motion.button>
    </motion.div>
  );
}
