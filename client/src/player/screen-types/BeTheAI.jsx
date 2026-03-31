import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/sounds.js';

// ── Boot ──────────────────────────────────────────────────────────────────

function BootPhase({ progress }) {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(160deg,#0f0c29,#302b63,#1e1b4b)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      {/* Pulsing rings around Robo */}
      <div className="relative flex items-center justify-center mb-8">
        {[100, 160, 220].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full border border-indigo-400/25"
            style={{ width: size, height: size }}
            animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 2.2, delay: i * 0.35, repeat: Infinity }}
          />
        ))}
        <motion.span
          className="text-8xl relative z-10"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 0.2 }}
        >
          🤖
        </motion.span>
      </div>

      <motion.p
        className="text-indigo-400 font-mono text-sm tracking-widest mb-3 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Robo AI v1.0
      </motion.p>

      <motion.p
        className="text-white font-extrabold text-2xl text-center px-10 mb-10 leading-snug"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {progress < 100
          ? 'Loading cat recogniser...'
          : 'Ready! You are the AI now! 🤖'}
      </motion.p>

      {/* Progress bar */}
      <div className="w-64">
        <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-1.5">
          <motion.div
            className="h-full bg-indigo-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-indigo-400 font-mono text-xs text-center">{progress}%</p>
      </div>
    </motion.div>
  );
}

// ── Training ──────────────────────────────────────────────────────────────

function TrainingPhase({ card, revealed, cardIdx, total }) {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#1e1b4b,#312e81)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {/* Header bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4">
        <span className="bg-yellow-400 text-yellow-900 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide">
          📚 Training Mode
        </span>
        <span className="text-indigo-300 text-sm font-bold">{cardIdx + 1} / {total}</span>
      </div>

      {/* Progress dots */}
      <div className="absolute top-14 flex gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <motion.div
            key={i}
            className="h-1.5 rounded-full"
            animate={{
              width: i === cardIdx ? 20 : 6,
              backgroundColor: i < cardIdx ? '#818cf8' : i === cardIdx ? '#fff' : 'rgba(255,255,255,0.15)',
            }}
            transition={{ type: 'spring', stiffness: 300 }}
          />
        ))}
      </div>

      {/* Flip card */}
      <div className="mb-6">
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="question"
              className="w-52 h-64 bg-white/10 rounded-3xl border-2 border-indigo-400/40 flex flex-col items-center justify-center shadow-2xl"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.span
                className="text-7xl"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                ❓
              </motion.span>
              <p className="text-indigo-300 font-semibold text-sm mt-4">What is this?</p>
            </motion.div>
          ) : (
            <motion.div
              key="answer"
              className={`w-52 h-64 rounded-3xl border-4 flex flex-col items-center justify-center shadow-2xl ${
                card.isTarget
                  ? 'bg-emerald-900/70 border-emerald-400'
                  : 'bg-red-900/70 border-red-400'
              }`}
              initial={{ rotateY: -90, opacity: 0, scale: 0.9 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.span
                className="text-7xl"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15 }}
              >
                {card.emoji}
              </motion.span>
              <motion.div
                className={`mt-5 px-5 py-2 rounded-full font-extrabold text-base flex items-center gap-2 ${
                  card.isTarget ? 'bg-emerald-400 text-emerald-900' : 'bg-red-400 text-red-900'
                }`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.12 }}
              >
                <span>{card.isTarget ? '✅' : '❌'}</span>
                <span>{card.label}</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.p
        className="text-indigo-300 text-sm font-semibold text-center px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {revealed ? 'Loading into your brain... 🧠' : 'Study this example carefully!'}
      </motion.p>

      {/* Bottom progress bar */}
      <div className="absolute bottom-6 w-64">
        <div className="flex justify-between text-indigo-400 text-xs font-mono mb-1.5">
          <span>Training progress</span>
          <span>{Math.round((cardIdx / total) * 100)}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-indigo-400 rounded-full"
            animate={{ width: `${(cardIdx / total) * 100}%` }}
            transition={{ ease: 'linear', duration: 0.4 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ── Training Done ─────────────────────────────────────────────────────────

function TrainingDonePhase({ training, onContinue }) {
  const catCount    = training.filter(t => t.isTarget).length;
  const notCatCount = training.filter(t => !t.isTarget).length;

  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center px-8"
      style={{ background: 'linear-gradient(160deg,#064e3b,#065f46)' }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <motion.span
        className="text-8xl mb-6"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.2 }}
      >
        ⚡
      </motion.span>

      <motion.h2
        className="text-white font-extrabold text-3xl mb-3 text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Training Complete!
      </motion.h2>

      <motion.p
        className="text-emerald-300 font-semibold text-lg text-center mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
      >
        {training.length} examples loaded into your brain 🧠
      </motion.p>

      <motion.div
        className="flex gap-5 mb-10"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        <div className="bg-emerald-800/60 rounded-2xl px-7 py-4 text-center border border-emerald-600">
          <p className="text-3xl font-extrabold text-emerald-300">{catCount}</p>
          <p className="text-emerald-200 text-xs font-extrabold mt-1">🐱 CAT examples</p>
        </div>
        <div className="bg-red-900/50 rounded-2xl px-7 py-4 text-center border border-red-700">
          <p className="text-3xl font-extrabold text-red-300">{notCatCount}</p>
          <p className="text-red-200 text-xs font-extrabold mt-1">🚫 NOT CAT examples</p>
        </div>
      </motion.div>

      <motion.button
        onClick={onContinue}
        className="bg-emerald-400 text-emerald-900 font-extrabold text-xl px-10 py-4 rounded-2xl shadow-lg"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        Start the Test! →
      </motion.button>
    </motion.div>
  );
}

// ── Testing ───────────────────────────────────────────────────────────────

function TestingPhase({ question, testIdx, total, feedback, canAnswer, onAnswer }) {
  return (
    <motion.div
      className="h-full flex"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
    >
      {/* LEFT — image panel */}
      <div
        className="w-[42%] flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#1e1b4b,#312e81)' }}
      >
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="bg-amber-400 text-amber-900 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wide">
            🧪 Test Mode
          </span>
          <span className="text-indigo-300 text-sm font-bold">{testIdx + 1}/{total}</span>
        </div>

        {/* Card */}
        <motion.div
          className="bg-white/10 rounded-3xl border-2 border-white/20 px-10 py-8 flex flex-col items-center gap-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
        >
          <motion.span
            className="text-8xl leading-none"
            animate={feedback ? {
              scale: feedback.correct ? [1, 1.28, 1] : [1, 0.82, 1.1, 1],
            } : {}}
            transition={{ duration: 0.4 }}
          >
            {question.emoji}
          </motion.span>
          <p className="text-white/60 font-semibold text-sm">{question.label}</p>
        </motion.div>

        {/* Feedback overlay */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              className={`absolute inset-0 flex items-center justify-center ${
                feedback.correct ? 'bg-emerald-900/85' : 'bg-red-900/85'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.span
                className="text-9xl"
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 12 }}
              >
                {feedback.correct ? '✅' : '❌'}
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress dots */}
        <div className="absolute bottom-5 flex gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all ${
                i < testIdx ? 'bg-indigo-400 scale-110' : i === testIdx ? 'bg-white scale-125' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* RIGHT — question + buttons */}
      <div className="flex-1 bg-white flex flex-col px-7 py-7">
        <motion.p
          className="text-2xl font-extrabold text-slate-800 mb-1"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          Is this a CAT?
        </motion.p>
        <motion.p
          className="text-slate-400 text-sm font-semibold mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Use your training to decide! 🧠
        </motion.p>

        {/* Feedback message */}
        <AnimatePresence>
          {feedback && (
            <motion.div
              className={`mb-5 px-5 py-4 rounded-2xl border-l-4 ${
                feedback.correct
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-800'
                  : 'bg-red-50 border-red-400 text-red-800'
              }`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="font-extrabold text-sm leading-snug">{feedback.message}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-4 flex-1">
          <motion.button
            onClick={() => onAnswer(true)}
            disabled={!canAnswer}
            className={`flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 font-extrabold transition-colors ${
              canAnswer
                ? 'border-emerald-200 bg-emerald-50 hover:border-emerald-400 hover:bg-emerald-100 cursor-pointer'
                : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-50'
            }`}
            whileHover={canAnswer ? { scale: 1.02 } : {}}
            whileTap={canAnswer ? { scale: 0.96 } : {}}
          >
            <span className="text-5xl">🐱</span>
            <span className="text-emerald-700 text-xl font-extrabold">YES, it's a CAT!</span>
          </motion.button>

          <motion.button
            onClick={() => onAnswer(false)}
            disabled={!canAnswer}
            className={`flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 font-extrabold transition-colors ${
              canAnswer
                ? 'border-red-200 bg-red-50 hover:border-red-400 hover:bg-red-100 cursor-pointer'
                : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-50'
            }`}
            whileHover={canAnswer ? { scale: 1.02 } : {}}
            whileTap={canAnswer ? { scale: 0.96 } : {}}
          >
            <span className="text-5xl">🚫</span>
            <span className="text-red-700 text-xl font-extrabold">NOT a cat!</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Twist ─────────────────────────────────────────────────────────────────

function TwistPhase({ twist, onContinue }) {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center px-10"
      style={{ background: 'linear-gradient(160deg,#78350f,#92400e)' }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <motion.span
        className="text-8xl mb-6"
        initial={{ scale: 0, rotate: 20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 250, damping: 12, delay: 0.2 }}
      >
        🤯
      </motion.span>

      <motion.h2
        className="text-white font-extrabold text-2xl text-center mb-5"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        Wait — here's something cool!
      </motion.h2>

      <motion.div
        className="bg-amber-100 rounded-3xl px-7 py-6 mb-9 max-w-sm"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        <p className="text-amber-900 font-extrabold text-lg text-center leading-snug">
          {twist}
        </p>
      </motion.div>

      <motion.button
        onClick={onContinue}
        className="bg-amber-400 text-amber-900 font-extrabold text-xl px-10 py-4 rounded-2xl shadow-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        Got it! Continue →
      </motion.button>
    </motion.div>
  );
}

// ── Results ───────────────────────────────────────────────────────────────

function ResultsPhase({ score, total, onComplete }) {
  const isGood = score / total >= 0.6;

  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center px-8"
      style={{
        background: isGood
          ? 'linear-gradient(160deg,#064e3b,#065f46)'
          : 'linear-gradient(160deg,#1e1b4b,#312e81)',
      }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <motion.span
        className="text-7xl mb-4"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.3 }}
      >
        {isGood ? '🏆' : '🎯'}
      </motion.span>

      <motion.p
        className="text-white font-extrabold text-5xl mb-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        {score} / {total}
      </motion.p>

      <motion.p
        className={`font-bold text-lg mb-8 text-center ${isGood ? 'text-emerald-300' : 'text-indigo-300'}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
      >
        {isGood ? 'Great job, AI model! 🤖' : 'Good effort — real AI needs practice too!'}
      </motion.p>

      {/* The big lesson */}
      <motion.div
        className="bg-white/10 rounded-3xl px-7 py-6 mb-8 w-full max-w-sm"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 }}
      >
        <p className="text-white/60 font-extrabold text-xs uppercase tracking-widest mb-4">
          You learned just like a real AI:
        </p>
        {[
          'Studied training examples 📚',
          'Got tested on brand new things 🧪',
          'Made mistakes on things never seen 🤔',
          'Real AI learns from MILLIONS of examples!',
        ].map((item, i) => (
          <motion.div
            key={i}
            className="flex items-start gap-2.5 mb-2.5"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.75 + i * 0.1 }}
          >
            <span className="text-emerald-400 font-extrabold mt-0.5 flex-shrink-0">✓</span>
            <p className="text-white/90 text-sm font-semibold leading-snug">{item}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.button
        onClick={onComplete}
        className={`font-extrabold text-xl px-10 py-4 rounded-2xl shadow-lg ${
          isGood ? 'bg-emerald-400 text-emerald-900' : 'bg-indigo-400 text-white'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        Continue →
      </motion.button>
    </motion.div>
  );
}

// ── Main component ────────────────────────────────────────────────────────

export default function BeTheAI({ content, onComplete }) {
  const { training = [], test = [] } = content;

  const [phase, setPhase]         = useState('boot');
  const [bootProgress, setBoot]   = useState(0);
  const [cardIdx, setCardIdx]     = useState(0);
  const [revealed, setRevealed]   = useState(false);
  const [testIdx, setTestIdx]     = useState(0);
  const [answers, setAnswers]     = useState([]);
  const [feedback, setFeedback]   = useState(null); // { correct, message } | null
  const [canAnswer, setCanAnswer] = useState(true);
  const confettiFired             = useRef(false);

  // ── Boot: fill progress bar then advance
  useEffect(() => {
    if (phase !== 'boot') return;
    const id = setInterval(() => {
      setBoot(p => {
        if (p >= 100) {
          clearInterval(id);
          setTimeout(() => setPhase('training'), 700);
          return 100;
        }
        return p + 2;
      });
    }, 40);
    return () => clearInterval(id);
  }, [phase]);

  // ── Training: flip card after 0.9s, advance after 2.5s
  useEffect(() => {
    if (phase !== 'training') return;
    setRevealed(false);
    sounds.tap();

    const flipId = setTimeout(() => {
      setRevealed(true);
      sounds.correct();
    }, 900);

    const nextId = setTimeout(() => {
      if (cardIdx < training.length - 1) {
        setCardIdx(i => i + 1);
      } else {
        sounds.complete();
        setPhase('training_done');
      }
    }, 2500);

    return () => { clearTimeout(flipId); clearTimeout(nextId); };
  }, [phase, cardIdx, training.length]);

  // ── Results confetti
  useEffect(() => {
    if (phase !== 'results' || confettiFired.current) return;
    confettiFired.current = true;
    const score = answers.filter(a => a.correct).length;
    if (score / test.length >= 0.6) {
      sounds.complete();
      confetti({
        particleCount: 200, spread: 85, origin: { y: 0.5 },
        colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'],
      });
    }
  }, [phase, answers, test.length]);

  function handleAnswer(userSaysYes) {
    if (!canAnswer) return;
    setCanAnswer(false);

    const question = test[testIdx];
    const correct  = userSaysYes === question.isTarget;

    let message;
    if (correct) {
      message = question.hint ? `✓ Correct! ${question.hint}` : '✓ Correct!';
      sounds.correct();
    } else {
      message = question.hint ? `Not quite! ${question.hint}` : 'Not quite — good try!';
      sounds.wrong();
    }

    setFeedback({ correct, message });
    setAnswers(prev => [...prev, { correct }]);

    setTimeout(() => {
      setFeedback(null);
      setCanAnswer(true);

      if (question.twist) {
        setPhase('twist');
      } else if (testIdx < test.length - 1) {
        setTestIdx(i => i + 1);
      } else {
        setPhase('results');
      }
    }, 1500);
  }

  function afterTwist() {
    if (testIdx < test.length - 1) {
      setTestIdx(i => i + 1);
      setPhase('testing');
    } else {
      setPhase('results');
    }
  }

  const score           = answers.filter(a => a.correct).length;
  const currentCard     = training[cardIdx];
  const currentQuestion = test[testIdx];

  return (
    <div className="h-full overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'boot' && (
          <BootPhase key="boot" progress={bootProgress} />
        )}
        {phase === 'training' && currentCard && (
          <TrainingPhase
            key={`train-${cardIdx}`}
            card={currentCard}
            revealed={revealed}
            cardIdx={cardIdx}
            total={training.length}
          />
        )}
        {phase === 'training_done' && (
          <TrainingDonePhase
            key="training_done"
            training={training}
            onContinue={() => setPhase('testing')}
          />
        )}
        {phase === 'testing' && currentQuestion && (
          <TestingPhase
            key={`test-${testIdx}`}
            question={currentQuestion}
            testIdx={testIdx}
            total={test.length}
            feedback={feedback}
            canAnswer={canAnswer}
            onAnswer={handleAnswer}
          />
        )}
        {phase === 'twist' && currentQuestion?.twist && (
          <TwistPhase
            key="twist"
            twist={currentQuestion.twist}
            onContinue={afterTwist}
          />
        )}
        {phase === 'results' && (
          <ResultsPhase
            key="results"
            score={score}
            total={test.length}
            onComplete={onComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
