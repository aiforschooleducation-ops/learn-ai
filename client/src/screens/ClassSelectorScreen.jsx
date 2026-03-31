import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessonsApi } from '../api/lessons.api.js';
import { useAuth } from '../store/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import LogoutConfirmModal from '../components/LogoutConfirmModal.jsx';

const CLASS_COLORS = [
  { from: '#6366f1', to: '#8b5cf6', emoji: '🚀' },
  { from: '#f59e0b', to: '#f97316', emoji: '🌟' },
  { from: '#10b981', to: '#06b6d4', emoji: '🎯' },
  { from: '#ec4899', to: '#8b5cf6', emoji: '💡' },
];

export default function ClassSelectorScreen() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  useEffect(() => {
    lessonsApi.getClasses().then(data => {
      // Auto-redirect if only one class
      if (data.length === 1) {
        navigate(`/class/${data[0].id}/lessons`, { replace: true });
      } else {
        setClasses(data);
        setLoading(false);
      }
    }).catch(() => setLoading(false));
  }, []);

  const name = (user?.displayName || user?.username || '').split('-')[0];
  const displayName = name.charAt(0).toUpperCase() + name.slice(1);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(160deg, #f0f4ff 0%, #faf5ff 100%)' }}>
      {showLogout && (
        <LogoutConfirmModal
          onConfirm={logout}
          onCancel={() => setShowLogout(false)}
        />
      )}
      {/* Header */}
      <header className="px-6 pt-6 pb-4 flex items-center justify-between max-w-2xl mx-auto">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl">🤖</span>
          <span className="font-extrabold text-slate-800 text-lg">LearnAI</span>
        </div>
        <button
          onClick={() => setShowLogout(true)}
          className="text-sm text-slate-500 hover:text-slate-800 bg-white border border-slate-200 px-4 py-2 rounded-xl font-medium transition-colors"
        >
          Sign out
        </button>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {/* Greeting */}
        <div className="mb-10 text-center">
          <div className="text-6xl mb-4">🌟</div>
          <h1 className="text-4xl font-extrabold text-slate-900">Hi, {displayName}!</h1>
          <p className="text-slate-500 text-lg mt-2 font-medium">Pick your class to start learning</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {classes.map((cls, i) => {
            const color = CLASS_COLORS[i % CLASS_COLORS.length];
            return (
              <button
                key={cls.id}
                onClick={() => navigate(`/class/${cls.id}/lessons`)}
                className="text-left rounded-3xl p-6 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
                style={{ background: `linear-gradient(135deg, ${color.from}, ${color.to})` }}
              >
                <div className="text-5xl mb-4">{color.emoji}</div>
                <h3 className="text-2xl font-extrabold">{cls.name}</h3>
                <p className="text-white/80 text-sm mt-1 font-medium">Grade {cls.grade} · Tap to explore →</p>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
