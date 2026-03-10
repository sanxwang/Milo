import React from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { pageVariants } from '../components/Animations';

export function ConfirmOrderPage({ tea, onBack, onNavigate, character = 'brendon' }) {
  if (!tea) {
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
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Button onClick={onBack}>返回首页</Button>
      </motion.div>
    );
  }
  
  const shareText = `✨ 我在Brendon AI奶茶研究所选了这款饮品\n🧋 ${tea.name}\n快来和我一起玩！`;
  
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
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ fontSize: '150px', marginBottom: '30px' }}
        >
          🎉
        </motion.div>

        <h1 style={{
          fontSize: '56px',
          fontWeight: '900',
          color: '#333',
          marginBottom: '25px',
          textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
        }}>
          订单确认
        </h1>

        <div style={{
          padding: '30px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          marginBottom: '40px',
          marginTop: '40px'
        }}>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              fontSize: '100px',
              marginBottom: '20px'
            }}
          >
            {tea.emoji}
          </motion.div>

          <h2 style={{
            fontSize: '44px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px'
          }}>
            {tea.name}
          </h2>

          <p style={{
            fontSize: '18px',
            color: '#333',
            marginBottom: '25px',
            opacity: 0.8,
            lineHeight: '1.6'
          }}>
            {tea.description}
          </p>

          <div style={{
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '12px',
            fontSize: '16px',
            color: '#333',
            fontWeight: '500',
            lineHeight: '1.8'
          }}>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ marginBottom: '12px' }}
            >
              🏪 请到柜台出示此页面
            </motion.div>
            <div>⏱️ 稍等片刻，精心调配中...</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              onClick={onBack}
              style={{ width: '100%', padding: '18px', fontSize: '18px' }}
            >
              返回首页 ←
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(shareText);
                alert('分享文本已复制！');
              }}
              style={{ width: '100%', padding: '18px', fontSize: '18px' }}
            >
              分享 📱
            </Button>
          </motion.div>
        </div>

        <motion.div
          style={{ marginTop: '50px' }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <BrendonCharacter character={character} expression="celebrate" size="md" animate={true} />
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
