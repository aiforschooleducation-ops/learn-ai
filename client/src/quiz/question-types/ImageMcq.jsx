import { motion } from 'framer-motion';
import { sounds } from '../../utils/sounds.js';

const THEMES = [
  { bg: 'linear-gradient(160deg,#d97706,#ea580c)', border: 'border-amber-500', bg2: 'bg-amber-50', text: 'text-amber-700', badge: 'bg-amber-500' },
  { bg: 'linear-gradient(160deg,#7c3aed,#4f46e5)', border: 'border-violet-500', bg2: 'bg-violet-50', text: 'text-violet-700', badge: 'bg-violet-500' },
  { bg: 'linear-gradient(160deg,#0891b2,#0369a1)', border: 'border-cyan-500',   bg2: 'bg-cyan-50',   text: 'text-cyan-700',   badge: 'bg-cyan-500'   },
];

const optionVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 16 },
  show:   (i) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 380, damping: 22, delay: i * 0.07 },
  }),
};

export default function ImageMcq({ question, selectedId, onAnswer, onNext, hasAnswered, isLast, submitting, error }) {
  const { prompt, options = [] } = question;
  const theme = THEMES[0];

  function handleAnswer(id) {
    sounds.tap();
    onAnswer(id);
  }

  return (
    <div className="h-full flex">

      {/* LEFT — question panel */}
      <div
        className="w-[42%] flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden px-6"
        style={{ background: theme.bg }}
      >
        <div className="absolute w-56 h-56 rounded-full border border-white/10" />
        <div className="absolute w-36 h-36 rounded-full bg-white/5" />
        <motion.span
          className="text-8xl leading-none relative z-10 drop-shadow-2xl mb-6"
          animate={hasAnswered ? { y: [0, -8, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          🤔
        </motion.span>
        <p className="relative z-10 text-white font-extrabold text-xl text-center leading-snug">
          {prompt}
        </p>
      </div>

      {/* RIGHT — options */}
      <div className="flex-1 bg-white flex flex-col px-6 py-6">
        <p className="text-slate-500 text-sm font-bold uppercase tracking-wide mb-4">Pick the right answer</p>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {options.map((opt, i) => {
            const isSelected = selectedId === opt.id;
            return (
              <motion.button
                key={opt.id}
                custom={i}
                variants={optionVariants}
                initial="hidden"
                animate={isSelected
                  ? { scale: [1, 1.06, 1], borderColor: '#f59e0b', transition: { type: 'spring', stiffness: 500, damping: 15 } }
                  : 'show'
                }
                onClick={() => handleAnswer(opt.id)}
                className={`flex flex-col items-center justify-center gap-3 rounded-2xl border-2 transition-colors p-4 ${
                  isSelected
                    ? `${theme.border} ${theme.bg2} shadow-lg`
                    : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
              >
                <motion.span
                  className="text-5xl leading-none"
                  animate={isSelected ? { rotate: [0, -10, 10, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.35 }}
                >
                  {opt.emoji}
                </motion.span>
                <span className={`text-sm font-extrabold text-center leading-tight ${isSelected ? theme.text : 'text-slate-700'}`}>
                  {opt.text}
                </span>
                {isSelected && (
                  <motion.span
                    className={`text-xs ${theme.badge} text-white font-extrabold px-2.5 py-0.5 rounded-full`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 600, damping: 18 }}
                  >
                    ✓
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>

        {error && <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-2 mt-3 font-medium">{error}</p>}

        <motion.button
          onClick={onNext}
          disabled={!hasAnswered || submitting}
          className={`mt-4 flex-shrink-0 w-full py-4 rounded-2xl font-extrabold text-lg transition-colors ${
            hasAnswered
              ? 'bg-amber-500 text-white hover:bg-amber-600 shadow-lg'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
          whileHover={hasAnswered ? { y: -2 } : {}}
          whileTap={hasAnswered ? { scale: 0.97 } : {}}
        >
          {!hasAnswered ? 'Pick an answer ↑' : isLast ? (submitting ? 'Submitting…' : 'Submit Quiz ✓') : 'Next Question →'}
        </motion.button>
      </div>
    </div>
  );
}
