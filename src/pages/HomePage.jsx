import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter, CharacterSwitcher } from '../components/UI';
import { storage } from '../utils/helpers';
import { pageVariants, containerVariants, itemVariants } from '../components/Animations';

export function HomePage({ onNavigate, character = 'brendon', onCharacterChange }) {
  const [userLevel, setUserLevel] = useState(1);
  
  useEffect(() => {
    setUserLevel(storage.getUserLevel());
  }, []);
  
  const getCharacterTitle = () => {
    if (character === 'milo') {
      return { main: 'Milo 🧋', sub: '奶茶工作室', desc: '😊 我在这里等你，选一个游戏一起玩吧！' };
    }
    return { main: 'Brendon 🧋', sub: '奶茶研究所', desc: '😏 老板让我推荐奶茶，但我更想和你玩游戏...\n选择你的冒险吧！' };
  };
  
  const title = getCharacterTitle();
  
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
        padding: '60px 40px',
        overflow: 'hidden',
        position: 'relative'
      }}
    >
      {/* 角色切换器 - 顶部 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        style={{
          position: 'absolute',
          top: '30px',
          right: '40px'
        }}
      >
        <CharacterSwitcher 
          currentCharacter={character}
          onCharacterChange={onCharacterChange}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          width: '100%'
        }}
      >
        {/* Logo & Title */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ marginBottom: '30px' }}
        >
          <h1 style={{
            fontSize: '64px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '10px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            {title.main}
          </h1>
          <p style={{
            fontSize: '24px',
            color: '#333',
            fontWeight: 'bold',
            opacity: 0.8
          }}>
            {title.sub}
          </p>
        </motion.div>

        {/* Description */}
        <motion.div style={{
          padding: '25px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '16px',
          marginBottom: '50px'
        }}>
          <p style={{
            fontSize: '18px',
            color: '#333',
            fontWeight: '500',
            lineHeight: '1.6',
            whiteSpace: 'pre-line'
          }}>
            {title.desc}
          </p>
        </motion.div>

        {/* Menu Grid - 3x3 */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: '16px',
            marginBottom: '40px',
            maxWidth: '900px'
          }}
        >
          <MenuOption 
            icon="🔮"
            title="占卜"
            desc="命运水晶球"
            onClick={() => onNavigate('fortune')}
          />
          <MenuOption 
            icon="🎲"
            title="随机"
            desc="天意安排"
            onClick={() => onNavigate('random')}
          />
          <MenuOption 
            icon="😈"
            title="吐槽"
            desc="AI推荐"
            onClick={() => onNavigate('roast')}
          />
          <MenuOption 
            icon="🧠"
            title="人格"
            desc="测试你的灵魂"
            onClick={() => onNavigate('personality')}
          />
          {userLevel >= 2 && (
            <MenuOption 
              icon="🤫"
              title="侦探"
              desc={`秘密Lv${userLevel}`}
              onClick={() => onNavigate('detective')}
            />
          )}
          <MenuOption 
            icon="🍵"
            title="秘密"
            desc="等餐窃窃私语"
            onClick={() => onNavigate('waiting')}
          />
          <MenuOption 
            icon="⭐"
            title="等级"
            desc={getLevelName(userLevel)}
            onClick={() => {}}
            disabled={true}
          />
        </motion.div>

        {/* Character */}
        <motion.div
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ marginTop: '40px' }}
        >
          <BrendonCharacter 
            character={character}
            expression="smirk" 
            size="lg" 
            animate={true} 
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function MenuOption({ icon, title, desc, onClick, disabled }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      variants={itemVariants}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      style={{
        padding: '24px',
        background: disabled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.2)',
        border: disabled ? '2px solid rgba(255, 255, 255, 0.2)' : '2px solid rgba(255, 255, 255, 0.4)',
        borderRadius: '16px',
        cursor: disabled ? 'default' : 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        transition: 'all 0.3s ease',
        opacity: disabled ? 0.6 : 1
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
          e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
        }
      }}
    >
      <span style={{ fontSize: '48px' }}>{icon}</span>
      <div style={{
        fontWeight: 'bold',
        color: '#333',
        fontSize: '16px'
      }}>
        {title}
      </div>
      <div style={{
        fontSize: '12px',
        color: '#333',
        opacity: 0.7
      }}>
        {desc}
      </div>
    </motion.button>
  );
}

function getLevelName(level) {
  const names = ['', '普通顾客', '熟客', '奶茶侦探', '情报员'];
  return names[level] || '神秘人';
}
