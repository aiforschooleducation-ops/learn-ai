import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DndContext, useDraggable, useDroppable, DragOverlay } from '@dnd-kit/core';
import confetti from 'canvas-confetti';
import { sounds } from '../../utils/sounds.js';

// ── Variants ────────────────────────────────────────────────────────────────
const poolContainer = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const poolItem = {
  hidden: { opacity: 0, y: 24, scale: 0.8 },
  show:   { opacity: 1, y: 0,  scale: 1, transition: { type: 'spring', stiffness: 400, damping: 24 } },
  exit:   { opacity: 0, scale: 0.5, x: 30, transition: { duration: 0.2 } },
};

function DraggableCard({ item, isWrong }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: item.id });
  const style = transform ? { transform: `translate3d(${transform.x}px,${transform.y}px,0)` } : undefined;
  return (
    <motion.div
      animate={isWrong ? { x: [0, -9, 9, -9, 9, -5, 5, 0] } : {}}
      transition={{ duration: 0.45 }}
    >
      <div
        ref={setNodeRef} style={style} {...listeners} {...attributes}
        className={`flex items-center gap-2.5 bg-white rounded-xl px-3 py-2.5 cursor-grab active:cursor-grabbing select-none border-2 shadow-sm transition-all ${
          isDragging ? 'opacity-20 border-indigo-300' : 'border-slate-200 hover:border-indigo-300 hover:shadow-md'
        }`}
      >
        <span className="text-2xl leading-none">{item.emoji}</span>
        <span className="text-sm font-extrabold text-slate-700 leading-tight">{item.label}</span>
      </div>
    </motion.div>
  );
}

const BUCKET_STYLES = {
  brand: { header: 'bg-indigo-600', over: 'ring-2 ring-indigo-400 bg-indigo-50', base: 'bg-indigo-50/40 border-indigo-100' },
  amber: { header: 'bg-amber-500',  over: 'ring-2 ring-amber-400 bg-amber-50',  base: 'bg-amber-50/40 border-amber-100'  },
  green: { header: 'bg-emerald-600',over: 'ring-2 ring-emerald-400 bg-green-50',base: 'bg-green-50/40 border-green-100'  },
  slate: { header: 'bg-slate-600',  over: 'ring-2 ring-slate-400 bg-slate-100', base: 'bg-slate-50/60 border-slate-200'  },
};

function DroppableBucket({ bucket, placedItems }) {
  const { isOver, setNodeRef } = useDroppable({ id: bucket.id });
  const s = BUCKET_STYLES[bucket.color] || BUCKET_STYLES.brand;
  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className={`${s.header} text-white rounded-t-xl px-3 py-2 flex items-center gap-2 flex-shrink-0`}>
        <span className="text-lg">{bucket.emoji}</span>
        <span className="font-extrabold text-sm">{bucket.label}</span>
      </div>
      <div
        ref={setNodeRef}
        className={`flex-1 rounded-b-xl border-2 p-2 transition-all flex flex-col gap-2 overflow-y-auto ${
          isOver ? s.over : s.base
        }`}
      >
        <AnimatePresence>
          {placedItems.map(item => (
            <motion.div
              key={item.id}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 text-sm font-bold ${
                item.status === 'correct'
                  ? 'border-green-400 bg-green-50 text-green-800'
                  : 'border-red-300 bg-red-50 text-red-700'
              }`}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: item.status === 'correct' ? [0.6, 1.15, 1] : 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.18 } }}
              transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            >
              <span className="text-xl leading-none">{item.emoji}</span>
              <span className="leading-tight">{item.label}</span>
              <span className="ml-auto">{item.status === 'correct' ? '✓' : '✗'}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        {placedItems.length === 0 && (
          <p className="text-xs text-slate-400 font-semibold text-center pt-3">Drop here</p>
        )}
      </div>
    </div>
  );
}

export default function SortIt({ content, onComplete }) {
  const { instruction = 'Sort the items!', buckets = [], items: initialItems = [] } = content;
  const [placed, setPlaced]       = useState({});
  const [activeId, setActiveId]   = useState(null);
  const [wrongId, setWrongId]     = useState(null);
  const firedRef = useRef(false);

  const correctlyPlaced = Object.values(placed).filter(p => p.status === 'correct').length;
  const allCorrect      = correctlyPlaced === initialItems.length;
  const poolItems       = initialItems.filter(item => placed[item.id]?.status !== 'correct');

  useEffect(() => {
    if (allCorrect && !firedRef.current) {
      firedRef.current = true;
      sounds.complete();
      confetti({ particleCount: 180, spread: 80, origin: { y: 0.55 },
        colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'] });
    }
  }, [allCorrect]);

  function getItemsInBucket(bucketId) {
    return initialItems
      .filter(item => placed[item.id]?.bucketId === bucketId && placed[item.id]?.status !== undefined)
      .map(item => ({ ...item, status: placed[item.id].status }));
  }

  function handleDragEnd({ active, over }) {
    setActiveId(null);
    if (!over) return;
    const item = initialItems.find(i => i.id === active.id);
    if (!item) return;
    if (item.bucket === over.id) {
      sounds.correct();
      setPlaced(prev => ({ ...prev, [item.id]: { bucketId: over.id, status: 'correct' } }));
    } else {
      sounds.wrong();
      setWrongId(item.id);
      setPlaced(prev => ({ ...prev, [item.id]: { bucketId: over.id, status: 'wrong' } }));
      setTimeout(() => {
        setWrongId(null);
        setPlaced(prev => { const n = { ...prev }; delete n[item.id]; return n; });
      }, 700);
    }
  }

  const activeItem = initialItems.find(i => i.id === activeId);

  return (
    <DndContext onDragStart={({ active }) => setActiveId(active.id)} onDragEnd={handleDragEnd}>
      <div className="h-full flex">

        {/* LEFT — instruction + card pool */}
        <div
          className="w-[42%] flex-shrink-0 flex flex-col overflow-hidden"
          style={{ background: 'linear-gradient(160deg,#1e1b4b,#3730a3)' }}
        >
          <div className="px-5 pt-6 pb-4 flex-shrink-0">
            <p className="text-white font-extrabold text-lg leading-snug">{instruction}</p>
            <p className="text-indigo-300 text-xs font-semibold mt-1">Drag cards to the right →</p>
          </div>

          <motion.div
            className="flex-1 px-4 overflow-y-auto"
            variants={poolContainer}
            initial="hidden"
            animate="show"
          >
            <div className="space-y-2.5 pb-2">
              <AnimatePresence>
                {poolItems.map(item => (
                  <motion.div key={item.id} variants={poolItem} exit={poolItem.exit} layout>
                    <DraggableCard item={item} isWrong={wrongId === item.id} />
                  </motion.div>
                ))}
              </AnimatePresence>
              {poolItems.length === 0 && !allCorrect && (
                <p className="text-indigo-300 text-sm font-semibold text-center pt-4">Check the buckets!</p>
              )}
              {allCorrect && (
                <motion.p
                  className="text-green-300 text-sm font-extrabold text-center pt-4"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                >
                  🎉 All sorted!
                </motion.p>
              )}
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="px-4 py-4 flex-shrink-0">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-400 rounded-full"
                  animate={{ width: `${(correctlyPlaced / initialItems.length) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                />
              </div>
              <span className="text-white/50 text-xs font-bold">{correctlyPlaced}/{initialItems.length}</span>
            </div>
          </div>
        </div>

        {/* RIGHT — drop buckets */}
        <div className="flex-1 bg-white flex flex-col px-5 py-5 gap-4">
          <div className="flex gap-3 flex-1 min-h-0">
            {buckets.map(bucket => (
              <DroppableBucket key={bucket.id} bucket={bucket} placedItems={getItemsInBucket(bucket.id)} />
            ))}
          </div>

          <motion.button
            disabled={!allCorrect}
            onClick={onComplete}
            className={`flex-shrink-0 w-full py-4 rounded-2xl font-extrabold text-lg transition-colors ${
              allCorrect
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
            whileHover={allCorrect ? { y: -2 } : {}}
            whileTap={allCorrect ? { scale: 0.97 } : {}}
          >
            {allCorrect ? '🎉 Excellent! Continue →' : 'Sort all items correctly to continue'}
          </motion.button>
        </div>
      </div>

      <DragOverlay dropAnimation={null}>
        {activeItem && (
          <div className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2.5 border-2 border-indigo-400 shadow-2xl rotate-2">
            <span className="text-2xl leading-none">{activeItem.emoji}</span>
            <span className="text-sm font-extrabold text-slate-700">{activeItem.label}</span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  );
}
