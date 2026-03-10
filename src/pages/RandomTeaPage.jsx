import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { teaMenu } from '../data/teas';
import { randomUtils } from '../utils/helpers';
import { RainbowLoader, pageVariants } from '../components/Animations';

export function RandomTeaPage({ onNavigate, onBack, character = 'brendon' }) {
  const [stage, setStage] = useState('ready');
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [displayItems, setDisplayItems] = useState(teaMenu.slice(0, 3));
  
  const handleSpin = () => {
    if (spinning) return;
    
    setSpinning(true);
    setStage('spinning');
    
    let count = 0;
    const interval = setInterval(() => {
      setDisplayItems(prev => [
        ...prev.slice(1),
        teaMenu[Math.floor(Math.random() * teaMenu.length)]
      ]);
      count++;
      
      if (count > 20) {
        clearInterval(interval);
        const finalResult = randomUtils.getRandomTea(teaMenu);
        setResult(finalResult);
        setDisplayItems([
          teaMenu[Math.floor(Math.random() * teaMenu.length)],
          finalResult,
          teaMenu[Math.floor(Math.random() * teaMenu.length)]
        ]);
        setSpinning(false);
        setStage('result');
      }
    }, 50);
  };
  
  const handleTryAgain = () => {
    setStage('ready');
    setResult(null);
    setDisplayItems(teaMenu.slice(0, 3));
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
            maxWidth: '600px'
          }}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: '120px', marginBottom: '30px' }}
          >
            {result.emoji}
          </motion.div>

          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            {result.name}
          </h1>

          <p style={{
            fontSize: '20px',
            color: '#333',
            marginBottom: '50px',
            opacity: 0.85
          }}>
            🎉 老天爷替你选好了！
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => onNavigate('confirm', result)}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                就它了 🎊
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="secondary"
                onClick={handleTryAgain}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                再转一次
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
        {stage === 'ready' && (
          <>
            <h1 style={{
              fontSize: '56px',
              fontWeight: '900',
              color: '#333',
              marginBottom: '20px',
              textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
            }}>
              🎲 老虎机
            </h1>

            <p style={{
              fontSize: '20px',
              color: '#333',
              marginBottom: '50px',
              opacity: 0.8
            }}>
              转动命运轮盘…
            </p>

            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}>
              <Button 
                onClick={handleSpin}
                style={{ 
                  padding: '25px 50px', 
                  fontSize: '24px',
                  width: '100%',
                  maxWidth: '500px'
                }}
              >
                🎰 开始转盘
              </Button>
            </motion.div>

            <motion.div style={{ marginTop: '60px' }}>
              <BrendonCharacter character={character} expression="smirk" size="lg" animate={true} />
              <p style={{
                fontSize: '18px',
                color: '#333',
                marginTop: '20px',
                fontWeight: '500'
              }}>
                😏 试试你的运气！
              </p>
            </motion.div>
          </>
        )}

        {(stage === 'spinning' || stage === 'ready') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 1fr',
              gap: '24px',
              marginTop: stage === 'ready' ? '80px' : '0',
              marginBottom: stage === 'spinning' ? '40px' : '0'
            }}
          >
            {displayItems.map((tea, idx) => (
              <motion.div
                key={idx}
                layout
                style={{
                  padding: '30px',
                  background: idx === 1 ? 'linear-gradient(135deg, #ffa500 0%, #ff8c00 100%)' : 'rgba(255, 255, 255, 0.2)',
                  borderRadius: '24px',
                  textAlign: 'center',
                  border: idx === 1 ? '4px solid white' : '2px solid rgba(255, 255, 255, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: idx === 1 ? '0 0 40px rgba(255, 165, 0, 0.5)' : 'none',
                  minHeight: '180px'
                }}
                animate={idx === 1 ? { scale: [1, 1.08, 1] } : {}}
                transition={idx === 1 ? { duration: 0.5, repeat: spinning ? Infinity : 0 } : {}}
              >
                <div style={{ fontSize: '80px', marginBottom: '12px' }}>
                  {tea.emoji}
                </div>
                <div style={{
                  fontSize: '16px',
                  color: idx === 1 ? 'white' : '#333',
                  fontWeight: 'bold'
                }}>
                  {tea.name}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {stage === 'spinning' && (
          <>
            <div style={{ marginTop: '40px' }}>
              <RainbowLoader size={100} />
            </div>
            <motion.div style={{ marginTop: '80px' }}>
              <BrendonCharacter character={character} expression="confused" size="lg" animate={true} />
            </motion.div>
          </>
        )}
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
