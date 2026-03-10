import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { personalityQuestions } from '../data/questions';
import { teaMenu, teaPersonalities } from '../data/teas';
import { RainbowLoader, pageVariants, containerVariants, itemVariants } from '../components/Animations';

export function PersonalityTestPage({ onNavigate, onBack, character = 'brendon' }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  
  const handleAnswer = (answer) => {
    const newScores = { ...scores };
    newScores[answer.personality] = (newScores[answer.personality] || 0) + 1;
    setScores(newScores);
    
    if (currentQuestion < personalityQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setLoading(true);
      setTimeout(() => {
        calculateResult(newScores);
        setLoading(false);
      }, 1500);
    }
  };
  
  const calculateResult = (finalScores) => {
    let topPersonality = 'classic';
    let topScore = 0;
    
    Object.entries(finalScores).forEach(([personality, score]) => {
      if (score > topScore) {
        topScore = score;
        topPersonality = personality;
      }
    });
    
    const recommendedTea = teaMenu.find(tea => tea.personality === topPersonality) || teaMenu[0];
    const personalityInfo = teaPersonalities[topPersonality] || teaPersonalities.classic;
    
    setResult({
      personality: personalityInfo,
      tea: recommendedTea,
      percentage: Math.round((topScore / personalityQuestions.length) * 100)
    });
    setShowResult(true);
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
          分析你的性格中...
        </motion.p>
        <RainbowLoader size={150} />
      </motion.div>
    );
  }
  
  if (showResult && result) {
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
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: '120px', marginBottom: '30px' }}
          >
            {result.personality.emoji}
          </motion.div>

          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            {result.personality.name}
          </h1>

          <p style={{
            fontSize: '18px',
            color: '#333',
            marginBottom: '30px',
            opacity: 0.8,
            lineHeight: '1.8'
          }}>
            {result.personality.description}
          </p>

          <div style={{
            padding: '25px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            marginBottom: '40px'
          }}>
            <p style={{
              fontSize: '16px',
              color: '#333',
              fontWeight: 'bold'
            }}>
              匹配度：{result.percentage}%
            </p>
            <div style={{
              width: '100%',
              height: '8px',
              background: 'rgba(255, 255, 255, 0.3)',
              borderRadius: '4px',
              overflow: 'hidden',
              marginTop: '10px'
            }}>
              <motion.div
                animate={{ width: `${result.percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #ffa500 0%, #ff8c00 100%)',
                  borderRadius: '4px'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '40px' }}>
            <p style={{
              fontSize: '16px',
              color: '#333',
              marginBottom: '15px',
              fontWeight: '500'
            }}>
              🎯 为你推荐
            </p>
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                fontSize: '80px',
                marginBottom: '12px'
              }}
            >
              {result.tea.emoji}
            </motion.div>
            <h3 style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '12px'
            }}>
              {result.tea.name}
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => onNavigate('confirm', result.tea)}
                style={{ width: '100%', padding: '18px', fontSize: '18px' }}
              >
                就要这个 ✨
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
  
  const question = personalityQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / personalityQuestions.length) * 100;
  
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
          问题 {currentQuestion + 1} / {personalityQuestions.length}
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

        <motion.div 
          variants={containerVariants}
          initial="initial"
          animate="animate"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '16px',
            marginBottom: '40px'
          }}
        >
          {question.answers.map((answer, idx) => (
            <motion.button
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleAnswer(answer)}
              style={{
                padding: '20px',
                background: 'rgba(255, 255, 255, 0.2)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderRadius: '16px',
                fontSize: '16px',
                color: '#333',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                textAlign: 'left',
                fontWeight: '500'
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
              {answer.text}
            </motion.button>
          ))}
        </motion.div>

        <motion.div>
          <BrendonCharacter character={character} expression="confused" size="lg" animate={true} />
          <p style={{
            fontSize: '18px',
            color: '#333',
            marginTop: '20px',
            fontWeight: '500'
          }}>
            🤔 想想吧...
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
