import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { lessonsApi } from '../api/lessons.api.js';
import { useAuth } from '../store/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import LogoutConfirmModal from '../components/LogoutConfirmModal.jsx';

const LESSON_THEMES = [
  { emoji: '📱', color: '#4f46e5', light: '#ede9fe', label: 'text-indigo-700' },
  { emoji: '📺', color: '#d97706', light: '#fef3c7', label: 'text-amber-700'  },
  { emoji: '🧠', color: '#059669', light: '#d1fae5', label: 'text-emerald-700'},
];

const STATUS_MAP = {
  completed:   { text: '⭐ Done!',    bg: '#dcfce7', fg: '#15803d' },
  in_progress: { text: '▶ Continue', bg: '#fef3c7', fg: '#92400e' },
  not_started: { text: 'Start →',    bg: '#ede9fe', fg: '#4f46e5' },
  locked:      { text: '🔒 Locked',  bg: '#f1f5f9', fg: '#94a3b8' },
};

export default function LessonListScreen() {
  const { classId }           = useParams();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout }      = useAuth();
  const navigate              = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    lessonsApi.getLessons(classId).then(setLessons).finally(() => setLoading(false));
  }, [classId]);

  const rawName   = (user?.displayName || user?.username || '').split('-')[0];
  const name      = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const completed = lessons.filter(l => l.status === 'completed').length;
  const total     = lessons.length;

  return (
    <div className="h-screen flex overflow-hidden bg-slate-100">
      {showLogout && (
        <LogoutConfirmModal
          onConfirm={logout}
          onCancel={() => setShowLogout(false)}
        />
      )}

      {/* LEFT — student identity panel */}
      <div
        className="w-[38%] flex-shrink-0 flex flex-col relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#1e1b4b,#3730a3,#4f46e5)' }}
      >
        {/* Decorative rings */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-white/5" />
        <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full border border-white/8" />
        <div className="absolute top-1/3 -right-16 w-48 h-48 rounded-full border border-white/5" />

        {/* Top nav */}
        <div className="flex items-center justify-end px-6 pt-6 flex-shrink-0">
          <button
            onClick={() => setShowLogout(true)}
            className="text-white/60 hover:text-white text-sm font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors"
          >Sign out</button>
        </div>

        {/* Avatar + greeting */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 relative z-10">
          <div className="text-7xl mb-5">🤖</div>
          <p className="text-indigo-300 text-sm font-semibold mb-1">Hello there! 👋</p>
          <h1 className="text-3xl font-extrabold text-white text-center mb-1">{name}</h1>
          <p className="text-indigo-300 text-sm font-semibold mb-8">Your Adventures</p>

          {/* Stars */}
          <div className="flex gap-2 mb-3">
            {Array.from({ length: total }).map((_, i) => (
              <span key={i} className={`text-3xl transition-all ${i < completed ? 'opacity-100' : 'opacity-20'}`}>⭐</span>
            ))}
          </div>
          <p className="text-indigo-300 text-xs font-bold mb-5">{completed} of {total} complete</p>

          {/* Progress bar */}
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-400 to-violet-400 rounded-full transition-all duration-700"
              style={{ width: total > 0 ? `${(completed / total) * 100}%` : '0%' }}
            />
          </div>
        </div>
      </div>

      {/* RIGHT — lesson list */}
      <div className="flex-1 bg-white flex flex-col overflow-hidden">
        <div className="px-7 pt-7 pb-4 flex-shrink-0 border-b border-slate-100">
          <h2 className="text-2xl font-extrabold text-slate-900">Your Lessons</h2>
          <p className="text-slate-400 text-sm font-semibold mt-0.5">Complete each one to unlock the next</p>
        </div>

        <div className="flex-1 overflow-y-auto px-7 py-5 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center h-48"><LoadingSpinner /></div>
          ) : (
            lessons.map((lesson, i) => {
              const theme  = LESSON_THEMES[i % LESSON_THEMES.length];
              const status = STATUS_MAP[lesson.status] || STATUS_MAP.not_started;
              const locked = lesson.status === 'locked';

              return (
                <button
                  key={lesson.id}
                  disabled={locked}
                  onClick={() => !locked && navigate(`/lesson/${lesson.id}/play`)}
                  className={`w-full text-left rounded-2xl border-2 overflow-hidden transition-all duration-200 ${
                    locked
                      ? 'border-slate-100 opacity-50 cursor-not-allowed'
                      : 'border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-stretch">
                    {/* Coloured side strip */}
                    <div
                      className="w-16 flex-shrink-0 flex flex-col items-center justify-center py-5 gap-1"
                      style={{ background: locked ? '#f1f5f9' : theme.light }}
                    >
                      <span className="text-2xl">{locked ? '🔒' : theme.emoji}</span>
                      <span className="text-xs font-extrabold" style={{ color: locked ? '#94a3b8' : theme.color }}>{i + 1}</span>
                    </div>

                    {/* Lesson info */}
                    <div className="flex-1 px-4 py-4">
                      <div className="flex items-start justify-between gap-3 mb-1">
                        <p className="font-extrabold text-slate-900 text-base leading-snug">{lesson.title}</p>
                        <span
                          className="flex-shrink-0 text-xs font-extrabold px-2.5 py-1 rounded-full"
                          style={{ background: status.bg, color: status.fg }}
                        >{status.text}</span>
                      </div>
                      <p className="text-xs text-slate-400 font-semibold">
                        {lesson.estimatedMinutes} min · {lesson.totalScreens} activities
                      </p>
                      {lesson.status === 'in_progress' && (
                        <div className="mt-2.5 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg,${theme.color},${theme.color}99)`,
                              width: `${Math.round((lesson.screensCompleted / lesson.totalScreens) * 100)}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>

                    {!locked && (
                      <div className="flex items-center pr-4">
                        <span className="text-slate-300 text-xl">›</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
