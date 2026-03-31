import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sounds } from '../../utils/sounds.js';

const THEMES = [
  { bg: 'linear-gradient(160deg,#4f46e5,#7c3aed)', dot: '#a78bfa' },
  { bg: 'linear-gradient(160deg,#d97706,#ea580c)', dot: '#fbbf24' },
  { bg: 'linear-gradient(160deg,#059669,#0891b2)', dot: '#6ee7b7' },
];

export default function StorySlide({ content, onComplete }) {
  const { character = '🤖', panels = [] } = content;
  const [idx, setIdx] = useState(0);

  const panel  = panels[idx] || {};
  const isLast = idx >= panels.length - 1;
  const theme  = THEMES[idx % THEMES.length];

  function advance() {
    sounds.tap();
    if (isLast) onComplete();
    else setIdx(i => i + 1);
  }

  return (
    <div className="h-full flex cursor-pointer select-none" onClick={advance}>

      {/* LEFT — illustrated page */}
      <div
        className="w-[42%] flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden"
        style={{ background: theme.bg }}
      >
        {/* Decorative rings */}
        <div className="absolute w-72 h-72 rounded-full border border-white/10" />
        <div className="absolute w-48 h-48 rounded-full border border-white/15" />
        <div className="absolute w-28 h-28 rounded-full bg-white/5" />

        {/* Character bounces in fresh on each panel */}
        <motion.span
          key={idx}
          className="text-[6.5rem] leading-none relative z-10 drop-shadow-2xl"
          initial={{ scale: 0.4, rotate: -15, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 18 }}
        >
          {character}
        </motion.span>

        {/* Dot progress */}
        <div className="absolute bottom-6 flex gap-2">
          {panels.map((_, i) => (
            <motion.div
              key={i}
              className="h-2 rounded-full"
              animate={{
                width: i === idx ? 24 : 8,
                background: i <= idx ? theme.dot : 'rgba(255,255,255,0.2)',
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      {/* RIGHT — text page */}
      <div className="flex-1 bg-white flex flex-col px-8 py-8 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            className="flex-1 flex flex-col"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          >
            <p className="flex-1 text-2xl font-bold text-slate-800 leading-relaxed">
              {panel.text}
            </p>

            {panel.highlight && (
              <motion.div
                className="bg-indigo-50 border-l-4 border-indigo-500 rounded-r-2xl px-5 py-4 mb-6"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, type: 'spring', stiffness: 300 }}
              >
                <p className="text-indigo-800 font-extrabold text-base leading-snug">
                  💡 {panel.highlight}
                </p>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        <p className="text-slate-400 text-sm font-semibold text-right flex-shrink-0">
          {isLast ? 'Tap to finish ✓' : 'Tap anywhere to continue →'}
        </p>
      </div>
    </div>
  );
}
