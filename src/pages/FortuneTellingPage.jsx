import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter, ResultCard } from '../components/UI';
import { teaMenu } from '../data/teas';
import { randomUtils } from '../utils/helpers';
import { RainbowLoader, pageVariants, fadeInVariants } from '../components/Animations';

export function FortuneTellingPage({ onNavigate, onBack, character = 'brendon' }) {
  const [stage, setStage] = useState('ready'); // ready, loading, result
  const [result, setResult] = useState(null);
  
  const handleStart = () => {
    setStage('loading');
    setTimeout(() => {
      const randomTea = randomUtils.getRandomTea(teaMenu);
      setResult(randomTea);
      setStage('result');
    }, 2500);
  };
  
  const handleTryAgain = () => {
    setStage('ready');
    setResult(null);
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
            lineHeight: '1.8',
            opacity: 0.85
          }}>
            {getFortuneMessage(result.name)}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => onNavigate('confirm', result)}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                就要这一杯 ✨
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="secondary"
                onClick={handleTryAgain}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                再占卜一次
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* 返回按钮 */}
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
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ fontSize: '140px', marginBottom: '30px' }}
            >
              🔮
            </motion.div>

            <h1 style={{
              fontSize: '56px',
              fontWeight: '900',
              color: '#333',
              marginBottom: '20px',
              textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
            }}>
              命运占卜
            </h1>

            <p style={{
              fontSize: '20px',
              color: '#333',
              marginBottom: '50px',
              opacity: 0.8,
              lineHeight: '1.6'
            }}>
              水晶球正在旋转...<br/>
              让奶茶命运为你指引
            </p>

            <motion.div
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
            >
              <Button 
                onClick={handleStart}
                style={{ 
                  padding: '25px 50px', 
                  fontSize: '24px',
                  width: '100%',
                  maxWidth: '500px'
                }}
              >
                开始占卜 🔮
              </Button>
            </motion.div>

            <motion.div style={{ marginTop: '60px' }}>
              <BrendonCharacter character={character} expression="sparkle" size="lg" animate={true} />
              <p style={{
                fontSize: '18px',
                color: '#333',
                marginTop: '20px',
                fontWeight: '500'
              }}>
                ✨ 按下按钮，命运即将揭晓
              </p>
            </motion.div>
          </>
        )}

        {stage === 'loading' && (
          <>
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
              占卜中... 水晶球在发光
            </motion.p>
            <RainbowLoader size={150} />
            <motion.div style={{ marginTop: '80px' }}>
              <BrendonCharacter character={character} expression="confused" size="lg" animate={true} />
            </motion.div>
          </>
        )}
      </motion.div>

      {/* 返回按钮 */}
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

function getFortuneMessage(teaName) {
  const messages = {
    '珍珠奶茶': '今天适合稳定的快乐，珍珠奶茶能给你安稳的幸福感。',
    '抹茶拿铁': '你需要一点冷静和思考，抹茶的清苦能帮助你看清事物。',
    '芋泥波波奶茶': '今天适合甜一点的快乐，芋泥能补充你的能量。',
    '杨枝甘露': '热情和活力正在靠近，杨枝甘露会让你保持火热。',
    '美式咖啡': '今天需要一些清醒和刺激，咖啡会让你保持敏锐。',
    '草莓鲜奶茶': '温柔和浪漫正在路上，草莓奶茶会治愈你的心。',
    '黑糖珍珠鲜奶': '你有力量在今天做出改变，浓郁的黑糖会给你勇气。',
    '柠檬茶': '保持清醒和理性，柠檬茶会让你做出正确决定。'
  };
  
  return messages[teaName] || '命运已经做出了选择。';
}
