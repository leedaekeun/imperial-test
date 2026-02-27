import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Intro from './components/Intro';
import Question from './components/Question';
import Loading from './components/Loading';
import Result from './components/Result';

export default function App() {
  const [step, setStep] = useState('intro'); // 'intro', 'question', 'loading', 'result'
  const [questionIndex, setQuestionIndex] = useState(0);
  const [scores, setScores] = useState({
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0
  });

  const handleStart = () => {
    setStep('question');
  };

  const handleAnswer = (type) => {
    setScores(prev => ({
      ...prev,
      [type]: prev[type] + 1
    }));

    if (questionIndex < 11) {
      setQuestionIndex(prev => prev + 1);
    } else {
      setStep('loading');
      setTimeout(() => {
        setStep('result');
      }, 3000); // 3 seconds loading
    }
  };

  const handleRetest = () => {
    setScores({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
    setQuestionIndex(0);
    setStep('intro');
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative overflow-x-hidden bg-slate-950 text-white font-serif">
      <AnimatePresence mode="wait">
        {step === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <Intro onStart={handleStart} />
          </motion.div>
        )}

        {step === 'question' && (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full w-full"
          >
            <Question
              questionIndex={questionIndex}
              onAnswer={handleAnswer}
            />
          </motion.div>
        )}

        {step === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <Loading />
          </motion.div>
        )}

        {step === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full"
          >
            <Result scores={scores} onRetest={handleRetest} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
