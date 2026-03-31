import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionRenderer from './QuestionRenderer.jsx';
import { useQuizEngine } from './useQuizEngine.js';

export default function QuizPlayer({ quiz, lessonId }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { answers, recordAnswer, submitQuiz, submitting, error, allAnswered } = useQuizEngine(quiz);
  const navigate = useNavigate();

  const question    = quiz.questions[currentIndex];
  const isLast      = currentIndex === quiz.questions.length - 1;
  const hasAnswered = !!answers[question?.id];

  async function handleSubmit() {
    const result = await submitQuiz();
    navigate(`/lesson/${lessonId}/results`, { state: { result, quiz } });
  }

  function handleNext() {
    setCurrentIndex(i => i + 1);
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-100">
      {/* Header */}
      <header className="flex-shrink-0 h-20 flex items-center px-5 gap-4 bg-amber-900">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm flex-shrink-0 transition-colors"
        >←</button>
        <div className="flex-1 min-w-0">
          <p className="text-amber-300 text-xs font-extrabold uppercase tracking-widest leading-none mb-1.5">
            Quiz Time! 🎯
          </p>
          <div className="flex items-center gap-1.5">
            {quiz.questions.map((_, i) => (
              <motion.div
                key={i}
                className="h-1.5 rounded-full"
                animate={{
                  width: i === currentIndex ? 28 : 6,
                  backgroundColor: i < currentIndex ? '#fbbf24' : i === currentIndex ? '#fff' : 'rgba(255,255,255,0.2)',
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              />
            ))}
            <span className="text-white/30 text-xs font-bold ml-1">{currentIndex + 1}/{quiz.questions.length}</span>
          </div>
        </div>
        <span className="text-2xl flex-shrink-0">🎯</span>
      </header>

      {/* Question area — slides between questions */}
      <main className="flex-1 min-h-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="h-full"
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -36 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            <QuestionRenderer
              question={question}
              selectedId={answers[question?.id]}
              onAnswer={(id) => recordAnswer(question.id, id)}
              onNext={isLast ? handleSubmit : handleNext}
              hasAnswered={hasAnswered}
              isLast={isLast}
              submitting={submitting}
              error={error}
            />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
