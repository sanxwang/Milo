import React from 'react';
import { motion } from 'framer-motion';

// 角色表达库
export function BrendonCharacter({ character = 'brendon', expression = 'smirk', size = 'md', animate = true }) {
  const sizes = {
    sm: { fontSize: '60px' },
    md: { fontSize: '100px' },
    lg: { fontSize: '150px' }
  };
  
  // Brendon (男) - 调皮淘气的表情
  const brendonExpressions = {
    smirk: '😏',
    whisper: '🤫',
    clap: '👏',
    face_palm: '😑',
    shocked: '😨',
    peek: '👀',
    sparkle: '✨',
    cool: '😎',
    confused: '🤔',
    excited: '🤩',
    celebrate: '🎉'
  };
  
  // Milo (女) - 温柔优雅的表情
  const miloExpressions = {
    smirk: '😊',
    whisper: '🤫',
    clap: '👏',
    face_palm: '😌',
    shocked: '😲',
    peek: '👀',
    sparkle: '✨',
    cool: '😎',
    confused: '🤔',
    excited: '😍',
    celebrate: '🎊'
  };
  
  const expressions = character === 'milo' ? miloExpressions : brendonExpressions;
  
  return (
    <motion.div
      initial={animate ? { opacity: 0, scale: 0.8 } : {}}
      animate={animate ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        fontSize: sizes[size].fontSize,
        textAlign: 'center',
        marginBottom: '20px',
        filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))'
      }}
    >
      {expressions[expression] || expressions.smirk}
    </motion.div>
  );
}

// 通用按钮
export function Button({ children, onClick, variant = 'primary', size = 'md', disabled = false }) {
  const baseStyle = {
    padding: variant === 'primary' ? '15px 30px' : '10px 20px',
    fontSize: size === 'sm' ? '14px' : '16px',
    border: 'none',
    borderRadius: '12px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    opacity: disabled ? 0.5 : 1,
    transform: disabled ? 'none' : 'scale(1)'
  };
  
  const variantStyle = {
    primary: {
      background: 'linear-gradient(135deg, #ffd200 0%, #ffb700 100%)',
      color: '#333',
      boxShadow: '0 4px 15px rgba(255, 210, 0, 0.5)',
      fontWeight: 'bold'
    },
    secondary: {
      background: 'rgba(255, 210, 0, 0.15)',
      color: '#333',
      border: '2px solid #ffd200'
    },
    success: {
      background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      color: '#333',
      boxShadow: '0 4px 15px rgba(132, 250, 176, 0.4)'
    }
  };
  
  const style = { ...baseStyle, ...variantStyle[variant] };
  
  return (
    <motion.button
      style={style}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05, boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)' }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      {children}
    </motion.button>
  );
}

// 信息卡片
export function Card({ children, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        backdropFilter: 'blur(10px)',
        ...style
      }}
    >
      {children}
    </motion.div>
  );
}

// 对话气泡 (Brendon 的话)
export function DialogBubble({ text, expression = 'smirk', showExpression = true }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      {showExpression && (
        <BrendonCharacter expression={expression} size="md" />
      )}
      <div style={{
        background: 'rgba(102, 126, 234, 0.1)',
        border: '2px solid rgba(102, 126, 234, 0.5)',
        borderRadius: '12px',
        padding: '15px 20px',
        fontSize: '16px',
        lineHeight: '1.6',
        color: '#333',
        marginTop: '10px'
      }}>
        {text}
      </div>
    </div>
  );
}

// 选项按钮组
export function OptionButtons({ options, onSelect }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: options.length <= 2 ? '1fr 1fr' : '1fr',
      gap: '12px',
      marginTop: '20px'
    }}>
      {options.map((option, idx) => (
        <Button
          key={idx}
          variant="secondary"
          onClick={() => onSelect(option)}
          size="sm"
        >
          {option.text || option}
        </Button>
      ))}
    </div>
  );
}

// 进度条
export function ProgressBar({ current, total, size = 'md' }) {
  const percentage = (current / total) * 100;
  const heights = {
    sm: '4px',
    md: '8px',
    lg: '12px'
  };
  
  return (
    <div style={{
      width: '100%',
      height: heights[size],
      background: 'rgba(255, 255, 255, 0.2)',
      borderRadius: '10px',
      overflow: 'hidden',
      marginBottom: '20px'
    }}>
      <div style={{
        height: '100%',
        width: `${percentage}%`,
        background: 'linear-gradient(90deg, #84fab0 0%, #8fd3f4 100%)',
        transition: 'width 0.3s ease',
        borderRadius: '10px'
      }} />
    </div>
  );
}

// 结果显示卡片
export function ResultCard({ title, content, emoji, action = null }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <Card style={{ textAlign: 'center', marginTop: '30px' }}>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            fontSize: '80px',
            marginBottom: '15px'
          }}
        >
          {emoji}
        </motion.div>
        <h2 style={{
          fontSize: '24px',
          marginBottom: '10px',
          color: '#333'
        }}>
          {title}
        </h2>
        <div style={{
          fontSize: '16px',
          color: '#666',
          marginBottom: '20px',
          lineHeight: '1.8'
        }}>
          {content}
        </div>
        {action && (
          <div style={{ marginTop: '20px' }}>
            {action}
          </div>
        )}
      </Card>
    </motion.div>
  );
}

// 角色切换器
export function CharacterSwitcher({ currentCharacter = 'brendon', onCharacterChange }) {
  const characters = [
    { id: 'brendon', name: 'Brendon', emoji: '👨', color: '#667eea' },
    { id: 'milo', name: 'Milo', emoji: '👩', color: '#ff6b9d' }
  ];
  
  return (
    <div style={{
      display: 'flex',
      gap: '12px',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '12px 20px',
      background: 'rgba(255, 255, 255, 0.15)',
      borderRadius: '20px',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <span style={{
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#333',
        marginRight: '8px'
      }}>
        选择角色:
      </span>
      {characters.map(char => (
        <motion.button
          key={char.id}
          onClick={() => onCharacterChange(char.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: '8px 16px',
            borderRadius: '12px',
            border: currentCharacter === char.id ? `2px solid ${char.color}` : 'none',
            background: currentCharacter === char.id 
              ? `${char.color}22` 
              : 'rgba(255, 255, 255, 0.1)',
            color: '#333',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span style={{ fontSize: '18px' }}>{char.emoji}</span>
          {char.name}
        </motion.button>
      ))}
    </div>
  );
}

