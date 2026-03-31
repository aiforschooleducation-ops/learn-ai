import { motion } from 'framer-motion';
import { sounds } from '../../utils/sounds.js';

export default function TrueFalse({ question, selectedId, onAnswer, onNext, hasAnswered, isLast, submitting, error }) {
  const { prompt } = question;

  function handleAnswer(id) {
    sounds.tap();
    onAnswer(id);
  }

  return (
    <div className="h-full flex">

      {/* LEFT — question panel */}
      <div
        className="w-[42%] flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden px-6"
        style={{ background: 'linear-gradient(160deg,#d97706,#b45309)' }}
      >
        <div className="absolute w-56 h-56 rounded-full border border-white/10" />
        <div className="absolute w-36 h-36 rounded-full bg-white/5" />
        <motion.span
          className="text-8xl leading-none relative z-10 drop-shadow-2xl mb-6"
          animate={hasAnswered ? { rotate: [0, -10, 10, -8, 8, 0] } : {}}
          transition={{ duration: 0.5 }}
        >
          🤔
        </motion.span>
        <p className="relative z-10 text-white font-extrabold text-xl text-center leading-snug">
          {prompt}
        </p>
      </div>

      {/* RIGHT — TRUE / FALSE */}
      <div className="flex-1 bg-white flex flex-col px-6 py-6">
        <p className="text-slate-500 text-sm font-bold uppercase tracking-wide mb-4">Is this true or false?</p>

        <div className="flex flex-col gap-4 flex-1">
          {[
            { id: 'true',  emoji: '✅', label: 'TRUE',  selected: 'border-green-500 bg-green-50', text: 'text-green-700' },
            { id: 'false', emoji: '❌', label: 'FALSE', selected: 'border-red-500 bg-red-50',   text: 'text-red-700'   },
          ].map(opt => {
            const isSelected = selectedId === opt.id;
            return (
              <motion.button
                key={opt.id}
                onClick={() => handleAnswer(opt.id)}
                className={`flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 font-extrabold transition-colors ${
                  isSelected ? opt.selected + ' shadow-lg' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                }`}
                whileTap={{ scale: 0.95 }}
                animate={isSelected ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
              >
                <motion.span
                  className="text-6xl leading-none"
                  animate={isSelected ? { rotate: [0, -12, 12, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.35 }}
                >
                  {opt.emoji}
                </motion.span>
                <span className={`text-2xl font-extrabold ${isSelected ? opt.text : 'text-slate-600'}`}>
                  {opt.label}
                </span>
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
