import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username.trim(), password, 'student');
      navigate('/classes');
    } catch {
      setError('Oops! Wrong username or password 😅');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
         style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%)' }}>

      {/* Floating decorations */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {[
          { top: '8%',  left: '6%',  size: '3.5rem', emoji: '⭐', opacity: 0.35 },
          { top: '15%', right: '8%', size: '2.5rem', emoji: '🌙', opacity: 0.30 },
          { top: '55%', left: '3%', size: '2rem',   emoji: '✨', opacity: 0.25 },
          { top: '70%', right: '5%', size: '3rem',  emoji: '🚀', opacity: 0.30 },
          { bottom: '10%', left: '10%', size: '2.5rem', emoji: '💫', opacity: 0.25 },
          { bottom: '18%', right: '12%', size: '2rem',  emoji: '🌟', opacity: 0.20 },
        ].map((d, i) => (
          <span key={i} style={{ position:'absolute', fontSize: d.size, opacity: d.opacity,
            top:d.top, bottom:d.bottom, left:d.left, right:d.right }}>
            {d.emoji}
          </span>
        ))}
      </div>

      <div className="w-full max-w-sm relative z-10">
        {/* Character */}
        <div className="text-center mb-8">
          <div className="text-8xl mb-3 inline-block" style={{ animation: 'bounce 2s infinite' }}>🤖</div>
          <h1 className="text-4xl font-extrabold text-white tracking-tight">Hello there! 👋</h1>
          <p className="text-purple-200 text-lg mt-2 font-medium">Ready for an AI adventure?</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-7">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-base font-bold text-slate-700 mb-2">Your username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="e.g. arjun-tiger-82"
                autoComplete="username"
                className="w-full px-4 py-3.5 text-lg rounded-2xl border-2 border-slate-200 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-violet-400 transition"
              />
            </div>
            <div>
              <label className="block text-base font-bold text-slate-700 mb-2">Your password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Your secret password"
                autoComplete="current-password"
                className="w-full px-4 py-3.5 text-lg rounded-2xl border-2 border-slate-200 text-slate-900 placeholder-slate-300 focus:outline-none focus:border-violet-400 transition"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3 font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !username || !password}
              className="w-full py-4 rounded-2xl text-xl font-extrabold text-white transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}
            >
              {loading ? 'Going…' : "Let's Go! 🚀"}
            </button>
          </form>
        </div>

      </div>

      <style>{`@keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }`}</style>
    </div>
  );
}
