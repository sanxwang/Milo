import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button, BrendonCharacter } from '../components/UI';
import { waitingGameQuestions, intimacyPhrases } from '../data/waitingGameQuestions';
import { storage } from '../utils/helpers';
import { pageVariants, containerVariants, itemVariants } from '../components/Animations';

export function WaitingGamePage({ onNavigate, onBack, character = 'brendon' }) {
  const [stage, setStage] = useState('intro'); // intro, playing, feedback, complete
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [randomIntimacy, setRandomIntimacy] = useState('');
  
  useEffect(() => {
    // 随机选择一个亲密感语言
    const before = intimacyPhrases.before[Math.floor(Math.random() * intimacyPhrases.before.length)];
    setRandomIntimacy(before);
  }, []);
  
  const currentQuestion = waitingGameQuestions[currentQuestionIndex];
  
  const handleStart = () => {
    setStage('playing');
    setCurrentQuestionIndex(0);
    setScores(0);
    setSelectedOption(null);
    setShowFeedback(false);
  };
  
  const handleSelectOption = (option) => {
    if (selectedOption !== null) return; // 防止重复选择
    setSelectedOption(option);
    setShowFeedback(true);
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < waitingGameQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setShowFeedback(false);
    } else {
      setStage('complete');
    }
  };
  
  const handleBack = () => {
    setStage('intro');
    setCurrentQuestionIndex(0);
    setScores(0);
    setSelectedOption(null);
    setShowFeedback(false);
  };
  
  // 开场介绍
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
          padding: '60px 40px',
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
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '100px', marginBottom: '30px' }}
          >
            🍵
          </motion.div>

          <h1 style={{
            fontSize: '56px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            等餐小游戏
          </h1>

          <motion.div
            style={{
              padding: '30px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '16px',
              marginBottom: '40px'
            }}
          >
            <p style={{
              fontSize: '18px',
              color: '#333',
              fontWeight: '600',
              marginBottom: '15px',
              lineHeight: '1.8'
            }}>
              <span style={{ fontSize: '20px' }}>🤫</span> Brendon: "{randomIntimacy}"
            </p>
            <p style={{
              fontSize: '16px',
              color: '#333',
              opacity: 0.8,
              lineHeight: '1.8'
            }}>
              趁老板不注意，我想和你聊点秘密…
            </p>
            <p style={{
              fontSize: '14px',
              color: '#333',
              opacity: 0.6,
              marginTop: '15px',
              fontStyle: 'italic'
            }}>
              一共有 {waitingGameQuestions.length} 个秘密等着你发现
            </p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={handleStart}
              style={{ padding: '20px 50px', fontSize: '18px' }}
            >
              开始窃窃私语 💬
            </Button>
          </motion.div>

          <motion.div
            style={{ marginTop: '50px' }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <BrendonCharacter character={character} expression="smirk" size="lg" animate={true} />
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
  
  // 游戏进行中
  if (stage === 'playing') {
    const isCorrect = selectedOption && selectedOption.value === currentQuestion.correctAnswer;
    const hasAnswered = selectedOption !== null;
    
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
          justifyContent: 'flex-start',
          padding: '40px 40px',
          overflow: 'auto',
          paddingTop: '60px'
        }}
      >
        {/* 进度指示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            width: '100%',
            maxWidth: '700px',
            marginBottom: '30px'
          }}
        >
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '12px'
          }}>
            <span style={{
              fontSize: '14px',
              color: '#333',
              fontWeight: 'bold'
            }}>
              秘密 {currentQuestionIndex + 1} / {waitingGameQuestions.length}
            </span>
            <span style={{
              fontSize: '14px',
              color: '#333',
              opacity: 0.7
            }}>
              💎 {scores} 个秘密已解锁
            </span>
          </div>
          <div style={{
            width: '100%',
            height: '6px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '3px',
            overflow: 'hidden'
          }}>
            <motion.div
              animate={{ width: `${((currentQuestionIndex + 1) / waitingGameQuestions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              style={{
                height: '100%',
                background: 'linear-gradient(90deg, #ff6b6b 0%, #ff8c42 100%)',
                borderRadius: '3px'
              }}
            />
          </div>
        </motion.div>

        {/* 对话内容 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            width: '100%',
            maxWidth: '700px',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '20px',
            padding: '30px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            marginBottom: '30px'
          }}
        >
          {/* 角色表情和问题 */}
          <motion.div style={{ marginBottom: '20px' }}>
            <BrendonCharacter 
              character={character}
              expression={currentQuestion.characterExpression} 
              size="md" 
              animate={true} 
            />
          </motion.div>

          <motion.p style={{
            fontSize: '16px',
            color: '#333',
            fontWeight: '600',
            marginBottom: '8px',
            opacity: 0.8
          }}>
            {character === 'milo' ? 'Milo' : 'Brendon'} 偷偷问你：
          </motion.p>

          <h2 style={{
            fontSize: '24px',
            color: '#333',
            fontWeight: '900',
            marginBottom: '20px',
            lineHeight: '1.5'
          }}>
            {currentQuestion.question}
          </h2>

          {/* 亲密感提示 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{
              padding: '12px 16px',
              background: 'rgba(255, 82, 82, 0.15)',
              borderLeft: '3px solid rgba(255, 82, 82, 0.5)',
              borderRadius: '6px',
              fontSize: '14px',
              color: '#333',
              fontStyle: 'italic',
              opacity: 0.7
            }}
          >
            💬 "{currentQuestion.intimacyHint}"
          </motion.div>
        </motion.div>

        {/* 选项 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            width: '100%',
            maxWidth: '700px',
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '12px',
            marginBottom: '30px'
          }}
        >
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption && selectedOption.value === option.value;
            const isCorrectOption = option.value === currentQuestion.correctAnswer;
            
            let bgColor = 'rgba(255, 255, 255, 0.15)';
            let borderColor = 'rgba(255, 255, 255, 0.3)';
            
            if (hasAnswered) {
              if (isCorrectOption) {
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
                onClick={() => handleSelectOption(option)}
                disabled={hasAnswered}
                whileHover={!hasAnswered ? { scale: 1.02 } : {}}
                whileTap={!hasAnswered ? { scale: 0.98 } : {}}
                style={{
                  padding: '18px 20px',
                  background: bgColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: '12px',
                  fontSize: '16px',
                  color: '#333',
                  cursor: hasAnswered ? 'default' : 'pointer',
                  transition: 'all 0.3s ease',
                  fontWeight: isSelected ? 'bold' : '600',
                  textAlign: 'left',
                  opacity: hasAnswered && !isSelected && !isCorrectOption ? 0.5 : 1
                }}
                onMouseEnter={(e) => {
                  if (!hasAnswered) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!hasAnswered) {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                  }
                }}
              >
                <span>{isCorrectOption && hasAnswered ? '✓ ' : ''}</span>
                {option.text}
              </motion.button>
            );
          })}
        </motion.div>

        {/* 反馈信息 */}
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              width: '100%',
              maxWidth: '700px',
              marginBottom: '30px'
            }}
          >
            {/* 反馈对话 */}
            <motion.div
              style={{
                background: 'rgba(255, 255, 255, 0.15)',
                borderRadius: '16px',
                padding: '24px',
                marginBottom: '20px',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              <motion.div style={{ marginBottom: '15px' }}>
                <BrendonCharacter 
                  character={character}
                  expression={isCorrect ? "sparkle" : "peek"}
                  size="sm" 
                  animate={true} 
                />
              </motion.div>
              
              <p style={{
                fontSize: '15px',
                color: '#333',
                lineHeight: '1.8',
                whiteSpace: 'pre-line',
                marginBottom: '15px'
              }}>
                {isCorrect ? currentQuestion.feedback.correct : currentQuestion.feedback.wrong}
              </p>

              {/* 秘密叮嘱 */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{
                  padding: '12px 16px',
                  background: 'rgba(255, 193, 7, 0.15)',
                  borderLeft: '3px solid rgba(255, 193, 7, 0.5)',
                  borderRadius: '6px',
                  fontSize: '14px',
                  color: '#333',
                  fontWeight: '500'
                }}
              >
                🤐 "{currentQuestion.secretMessage}"
              </motion.div>
            </motion.div>

            {/* 继续按钮 */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleNext}
                style={{ width: '100%', padding: '16px' }}
              >
                {currentQuestionIndex < waitingGameQuestions.length - 1 ? '听下一个秘密 →' : '完成游戏 ✓'}
              </Button>
            </motion.div>
          </motion.div>
        )}

        <div style={{ height: '60px' }} />
      </motion.div>
    );
  }
  
  // 完成页面
  if (stage === 'complete') {
    const afterPhrase = intimacyPhrases.after[Math.floor(Math.random() * intimacyPhrases.after.length)];
    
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
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ fontSize: '100px', marginBottom: '30px' }}
          >
            🤫
          </motion.div>

          <h1 style={{
            fontSize: '52px',
            fontWeight: '900',
            color: '#333',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(255, 255, 255, 0.3)'
          }}>
            秘密都知道了！
          </h1>

          <div style={{
            padding: '30px',
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            marginBottom: '40px'
          }}>
            <p style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#333',
              marginBottom: '20px'
            }}>
              💎 {waitingGameQuestions.length} 个秘密已解锁
            </p>

            <p style={{
              fontSize: '16px',
              color: '#333',
              opacity: 0.8,
              lineHeight: '1.8',
              marginBottom: '20px'
            }}>
              你现在是我们的"自己人"了。
            </p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                fontSize: '16px',
                color: '#333',
                fontStyle: 'italic',
                fontWeight: '600',
                borderTop: '1px solid rgba(255,255,255,0.3)',
                paddingTop: '20px'
              }}
            >
              {afterPhrase}
            </motion.p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleBack}
                style={{ width: '100%', padding: '18px' }}
              >
                再来一遍 🔄
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="secondary"
                onClick={onBack}
                style={{ width: '100%', padding: '18px' }}
              >
                返回首页
              </Button>
            </motion.div>
          </div>

          <motion.div
            style={{ marginTop: '50px' }}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <BrendonCharacter character={character} expression="cool" size="lg" animate={true} />
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }
}
