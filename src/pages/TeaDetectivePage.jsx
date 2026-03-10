import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { teaDetectiveQuestions, teaDetectiveRewards } from '../data/questions';
import { storage } from '../utils/helpers';
import { RainbowLoader, pageVariants, containerVariants, itemVariants } from '../components/Animations';

export function TeaDetectivePage({ onNavigate, onBack, character = 'brendon' }) {
  const [stage, setStage] = useState('intro');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [userLevel, setUserLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    setUserLevel(storage.getUserLevel());
  }, []);
  
  const handleStart = () => {
    setStage('playing');
    setScore(0);
    setCurrentQuestion(0);
    setAnswered(false);
    setSelected(null);
  };
  
  const handleAnswer = (optionIdx) => {
    if (answered) return;
    
    setSelected(optionIdx);
    setAnswered(true);
    
    if (teaDetectiveQuestions[currentQuestion].options[optionIdx].isCorrect) {
      setScore(score + 1);
    }
  };
  
  const handleNext = () => {
    if (currentQuestion < teaDetectiveQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setSelected(null);
    } else {
      setLoading(true);
      setTimeout(() => {
        storage.recordResult('detective', score);
        if (score >= 4) {
          storage.setUserLevel(3);
          setUserLevel(3);
        }
        setStage('result');
        setLoading(false);
      }, 1500);
    }
  };
  
  if (loading) {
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
          justifyContent: 'center',
          flexDirection: 'column',
          gap: '30px'
        }}
      >
        <motion.p
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            fontSize: '20px',
            color: '#333',
            fontWeight: '500'
          }}
        >
          整理侦探笔记...
        </motion.p>
        <RainbowLoader size={150} />
      </motion.div>
    );
  }
  
  if (stage === 'intro') {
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
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '150px', marginBottom: '30px' }}
          >
            🤫
          </motion.div>

          <h1 style={{
            fontSize: '56px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '25px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            茶叶侦探
          </h1>

          <p style={{
            fontSize: '20px',
            color: '#333',
            marginBottom: '40px',
            opacity: 0.8,
            lineHeight: '1.8'
          }}>
            回答5个秘密问题，解锁奶茶知识<br/>
            成为真正的茶叶侦探！
          </p>

          <motion.div style={{
            padding: '30px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            marginBottom: '50px',
            marginTop: '40px'
          }}>
            <p style={{
              fontSize: '18px',
              color: '#333',
              fontWeight: '500',
              lineHeight: '1.8'
            }}>
              📝 5个问题<br/>
              ⏱️ 挑战你的茶叶知识<br/>
              🏆 赢取神秘奖励
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              onClick={handleStart}
              style={{ padding: '20px 50px', fontSize: '20px' }}
            >
              开始侦探 🔍
            </Button>
          </motion.div>

          <motion.div
            style={{ marginTop: '50px' }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <BrendonCharacter character={character} expression="peek" size="lg" animate={true} />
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
  
  if (stage === 'playing') {
    const question = teaDetectiveQuestions[currentQuestion];
    const progress = ((currentQuestion + 1) / teaDetectiveQuestions.length) * 100;
    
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
            maxWidth: '700px',
            width: '100%'
          }}
        >
          <div style={{
            fontSize: '16px',
            color: '#333',
            marginBottom: '20px',
            fontWeight: '500'
          }}>
            问题 {currentQuestion + 1} / {teaDetectiveQuestions.length}
          </div>
          <div style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '3px',
            overflow: 'hidden',
            marginBottom: '40px'
          }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #ffa500 0%, #ff8c00 100%)',
                borderRadius: '3px'
              }}
            />
          </div>

          <h2 style={{
            fontSize: '32px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '50px',
            lineHeight: '1.6'
          }}>
            {question.question}
          </h2>

          {/* Options */}
          <motion.div 
            variants={containerVariants}
            initial="initial"
            animate="animate"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '12px',
              marginBottom: '40px'
            }}
          >
            {question.options.map((option, idx) => {
              const isCorrect = option.isCorrect;
              const isSelected = selected === idx;
              const isAnswered = answered && (isSelected || isCorrect);
              
              let bgColor = 'rgba(255, 255, 255, 0.15)';
              let borderColor = 'rgba(255, 255, 255, 0.3)';
              
              if (answered) {
                if (isCorrect) {
                  bgColor = 'rgba(76, 175, 80, 0.3)';
                  borderColor = '#4CAF50';
                } else if (isSelected) {
                  bgColor = 'rgba(244, 67, 54, 0.3)';
                  borderColor = '#F44336';
                }
              }
              
              return (
                <motion.button
                  key={idx}
                  variants={itemVariants}
                  onClick={() => handleAnswer(idx)}
                  disabled={answered}
                  whileHover={!answered ? { scale: 1.03 } : {}}
                  whileTap={!answered ? { scale: 0.97 } : {}}
                  style={{
                    padding: '20px',
                    background: bgColor,
                    border: `2px solid ${borderColor}`,
                    borderRadius: '16px',
                    fontSize: '18px',
                    color: '#333',
                    cursor: answered ? 'default' : 'pointer',
                    transition: 'all 0.3s ease',
                    fontWeight: isAnswered ? 'bold' : '600',
                    opacity: answered && !isSelected && !isCorrect ? 0.5 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!answered) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!answered) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    }
                  }}
                >
                  {isCorrect && answered && '✓ '}
                  {option.text}
                </motion.button>
              );
            })}
          </motion.div>
          
          {answered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div style={{
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                marginBottom: '25px',
                fontSize: '16px',
                color: '#333',
                lineHeight: '1.6',
                fontWeight: '500'
              }}>
                💡 {question.hint}
              </div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  onClick={handleNext}
                  style={{ width: '100%', padding: '18px', fontSize: '18px' }}
                >
                  {currentQuestion < teaDetectiveQuestions.length - 1 ? '下一题 →' : '查看结果 🏆'}
                </Button>
              </motion.div>
            </motion.div>
          )}

          <motion.div
            style={{ marginTop: '40px' }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <BrendonCharacter character={character} expression="confused" size="sm" animate={true} />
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
  
  if (stage === 'result') {
    const reward = teaDetectiveRewards.find(r => score >= r.minScore) || teaDetectiveRewards[0];
    const levelChanged = score >= 4 && userLevel < 3;
    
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
            style={{ fontSize: '120px', marginBottom: '30px' }}
          >
            🏆
          </motion.div>

          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            案件破获！
          </h1>

          <p style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: '#333',
            marginBottom: '30px'
          }}>
            你的得分是 {score} / {teaDetectiveQuestions.length}
          </p>

          <div style={{
            padding: '30px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            marginBottom: '40px'
          }}>
            <p style={{
              fontSize: '18px',
              color: '#333',
              fontWeight: 'bold',
              marginBottom: '15px'
            }}>
              🎖️ {reward.title}
            </p>
            <p style={{
              fontSize: '16px',
              color: '#333',
              opacity: 0.8
            }}>
              {reward.message}
            </p>
            {levelChanged && (
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                style={{
                  fontSize: '18px',
                  color: '#FF6B00',
                  fontWeight: 'bold',
                  marginTop: '15px'
                }}
              >
                ⭐ 等级提升至 3 级！
              </motion.p>
            )}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => {
                  setStage('intro');
                  setCurrentQuestion(0);
                  setScore(0);
                  setAnswered(false);
                  setSelected(null);
                }}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                再测一次 🔄
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="secondary"
                onClick={onBack}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                返回首页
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
}
