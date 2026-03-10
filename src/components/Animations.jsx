import React from 'react';
import { motion } from 'framer-motion';

// 彩虹边框旋转加载器（iPhone风格）
export function RainbowLoader({ size = 80 }) {
  const colors = ['#ff006e', '#fb5607', '#ffbe0b', '#8338ec', '#3a86ff', '#06ffa5'];
  
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100%'
    }}>
      <div style={{
        position: 'relative',
        width: size,
        height: size
      }}>
        {/* 彩虹旋转边框 */}
        <svg
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            animation: 'rainbowSpin 2s linear infinite'
          }}
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#rainbowGradient)"
            strokeWidth="8"
            fill="none"
            strokeDasharray="70 280"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff006e" />
              <stop offset="16%" stopColor="#fb5607" />
              <stop offset="32%" stopColor="#ffbe0b" />
              <stop offset="48%" stopColor="#8338ec" />
              <stop offset="64%" stopColor="#3a86ff" />
              <stop offset="80%" stopColor="#06ffa5" />
              <stop offset="100%" stopColor="#ff006e" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* 中心点 */}
        <motion.div
          style={{
            position: 'absolute',
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            top: '50%',
            left: '50%',
            translateX: '-50%',
            translateY: '-50%'
          }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </div>
      
      <style>{`
        @keyframes rainbowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// 简洁的加载指示器
export function SimpleLoader({ text = 'Loading...' }) {
  const dotVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 0.6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      gap: '20px'
    }}>
      <div style={{
        display: 'flex',
        gap: '6px'
      }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            variants={dotVariants}
            animate="animate"
            transition={{ delay: i * 0.1 }}
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            }}
          />
        ))}
      </div>
      <motion.p
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{
          color: 'rgba(255,255,255,0.7)',
          fontSize: '14px',
          letterSpacing: '2px'
        }}
      >
        {text}
      </motion.p>
    </div>
  );
}

// 页面进入动画
export const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.95
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: 0.3
    }
  }
};

// 元素淡入动画
export const fadeInVariants = {
  initial: {
    opacity: 0,
    y: 20
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

// 元素从左滑入
export const slideInLeftVariants = {
  initial: {
    opacity: 0,
    x: -50
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

// 元素从右滑入
export const slideInRightVariants = {
  initial: {
    opacity: 0,
    x: 50
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut'
    }
  }
};

// 缩放进入
export const scaleInVariants = {
  initial: {
    opacity: 0,
    scale: 0.8
  },
  animate: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut'
    }
  }
};

// 列表项的容器变体
export const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

// 列表项变体
export const itemVariants = {
  initial: {
    opacity: 0,
    y: 10
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3
    }
  }
};
