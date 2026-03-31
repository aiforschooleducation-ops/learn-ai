import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/sounds.js';

export default function TapReveal({ content, onComplete }) {
  const { title = 'Tap to explore!', hotspots = [] } = content;
  const [revealed, setRevealed]    = useState(new Set());
  const [activeHotspot, setActive] = useState(null);
  const firedRef = useRef(false);

  const allRevealed = hotspots.length > 0 && hotspots.every(h => revealed.has(h.id));

  useEffect(() => {
    if (allRevealed && !firedRef.current) {
      firedRef.current = true;
      sounds.complete();
      confetti({ particleCount: 160, spread: 75, origin: { y: 0.55 },
        colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'] });
    }
  }, [allRevealed]);

  function tap(hotspot) {
    if (!revealed.has(hotspot.id)) sounds.tap();
    setRevealed(prev => new Set([...prev, hotspot.id]));
    setActive(hotspot);
  }

  return (
    <div className="h-full flex">

      {/* LEFT — scene with hotspots */}
      <div
        className="w-[42%] flex-shrink-0 flex flex-col relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#0369a1,#4f46e5,#7c3aed)' }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <p className="relative z-10 text-white font-extrabold text-sm text-center px-4 pt-5 pb-3 leading-snug">
          {title}
        </p>

        {/* Hotspot scene */}
        <div className="flex-1 relative">
          {hotspots.map(h => {
            const isRevealed = revealed.has(h.id);
            return (
              <motion.button
                key={h.id}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={() => tap(h)}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 z-10"
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.85 }}
                animate={isRevealed ? { scale: [1, 1.35, 1] } : {}}
                transition={isRevealed ? { duration: 0.35, ease: 'easeOut' } : { type: 'spring', stiffness: 400 }}
              >
                {!isRevealed && (
                  <span className="absolute inset-0 scale-150 rounded-full bg-white/30 animate-ping" />
                )}
                <span className={`text-4xl leading-none drop-shadow-lg ${isRevealed ? 'scale-125' : ''}`}>
                  {h.emoji}
                </span>
                <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm transition-all ${
                  isRevealed ? 'bg-white text-indigo-700' : 'bg-white/80 text-slate-700'
                }`}>
                  {isRevealed && '✓ '}{h.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="relative z-10 flex items-center justify-center gap-2 py-4">
          {hotspots.map(h => (
            <motion.div
              key={h.id}
              className="h-2 rounded-full"
              animate={{
                width: revealed.has(h.id) ? 20 : 8,
                background: revealed.has(h.id) ? '#fff' : 'rgba(255,255,255,0.3)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            />
          ))}
          <span className="text-white/50 text-xs font-bold ml-1">{revealed.size}/{hotspots.length}</span>
        </div>
      </div>

      {/* RIGHT — info + continue */}
      <div className="flex-1 bg-white flex flex-col px-7 py-7 overflow-hidden">
        <h2 className="text-lg font-extrabold text-slate-800 mb-5 flex-shrink-0">What did you find?</h2>

        <div className="flex-1 min-h-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeHotspot ? (
              <motion.div
                key={activeHotspot.id}
                className="bg-indigo-50 border-l-4 border-indigo-500 rounded-r-2xl px-5 py-5"
                initial={{ opacity: 0, x: 20, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <motion.span
                    className="text-3xl"
                    initial={{ scale: 0.5, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 15, delay: 0.08 }}
                  >
                    {activeHotspot.emoji}
                  </motion.span>
                  <p className="font-extrabold text-indigo-700 text-base">{activeHotspot.label}</p>
                </div>
                <p className="text-slate-700 font-semibold text-sm leading-relaxed">{activeHotspot.reveal}</p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="border-2 border-dashed border-slate-200 rounded-2xl px-5 py-8 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-4xl mb-3">👈</p>
                <p className="text-slate-400 font-semibold text-sm">Tap a glowing item on the left to discover its secret!</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Found list */}
          {revealed.size > 0 && (
            <div className="mt-5 space-y-2">
              <AnimatePresence>
                {hotspots.filter(h => revealed.has(h.id)).map(h => (
                  <motion.div
                    key={h.id}
                    className="flex items-center gap-2.5 px-3 py-2 bg-green-50 border border-green-100 rounded-xl"
                    initial={{ opacity: 0, x: 16, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  >
                    <span className="text-lg">{h.emoji}</span>
                    <span className="text-sm font-bold text-green-800">{h.label}</span>
                    <span className="text-green-500 ml-auto text-sm font-bold">✓</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        <motion.button
          disabled={!allRevealed}
          onClick={onComplete}
          className={`mt-6 flex-shrink-0 w-full py-4 rounded-2xl font-extrabold text-lg transition-colors ${
            allRevealed
              ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
          whileHover={allRevealed ? { y: -2 } : {}}
          whileTap={allRevealed ? { scale: 0.97 } : {}}
        >
          {allRevealed ? 'Continue →' : `Find ${hotspots.length - revealed.size} more thing${hotspots.length - revealed.size !== 1 ? 's' : ''}!`}
        </motion.button>
      </div>
    </div>
  );
}
