import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ScreenRenderer from './ScreenRenderer.jsx';
import { usePlayerNavigation } from './usePlayerNavigation.js';

export default function LessonPlayer({ lesson }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const { startLesson, markScreenComplete, markLessonComplete } = usePlayerNavigation(lesson.id);

  useEffect(() => { startLesson(); }, [lesson.id]);

  const screens = [...lesson.screens].sort((a, b) => a.order - b.order);
  const screen  = screens[currentIndex];
  const isLast  = currentIndex === screens.length - 1;

  async function handleScreenComplete() {
    await markScreenComplete(screen.id);
    if (isLast) {
      await markLessonComplete();
      navigate(`/lesson/${lesson.id}/quiz`);
    } else {
      setCurrentIndex(i => i + 1);
    }
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-100">
      {/* Header — spans full width, book-spine feel */}
      <header className="flex-shrink-0 h-20 flex items-center px-5 gap-4 bg-slate-900">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm flex-shrink-0 transition-colors"
        >←</button>
        <div className="flex-1 min-w-0">
          <p className="text-white/50 text-xs font-bold uppercase tracking-widest truncate leading-none mb-1.5">
            {lesson.title}
          </p>
          <div className="flex items-center gap-1.5">
            {screens.map((_, i) => (
              <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${
                i < currentIndex   ? 'bg-indigo-400 w-1.5' :
                i === currentIndex ? 'bg-white w-7' : 'bg-white/20 w-1.5'
              }`} />
            ))}
            <span className="text-white/30 text-xs font-bold ml-1">{currentIndex + 1}/{screens.length}</span>
          </div>
        </div>
        <span className="text-2xl flex-shrink-0">🤖</span>
      </header>

      {/* Storybook content — screen types own the full split */}
      <main className="flex-1 min-h-0">
        <ScreenRenderer screen={screen} onComplete={handleScreenComplete} lessonId={lesson.id} />
      </main>
    </div>
  );
}
