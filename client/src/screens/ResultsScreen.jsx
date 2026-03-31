import { useLocation, useNavigate, useParams } from 'react-router-dom';

export default function ResultsScreen() {
  const { lessonId }  = useParams();
  const { state }     = useLocation();
  const navigate      = useNavigate();
  const { result, quiz } = state || {};

  if (!result) { navigate('/classes'); return null; }

  const { score, passed, passScore, breakdown, nextLessonId } = result;
  const total = quiz?.questions?.length || 5;
  const stars = passed ? Math.ceil((score / total) * 3) : 0;

  return (
    <div className="min-h-screen flex flex-col" style={{
      background: passed
        ? 'linear-gradient(160deg,#f0fdf4 0%,#dcfce7 100%)'
        : 'linear-gradient(160deg,#fffbeb 0%,#fef3c7 100%)'
    }}>
      {/* Back */}
      <div className="px-5 pt-5">
        <button
          onClick={() => navigate('/classes')}
          className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 font-semibold text-sm bg-white px-3 py-2 rounded-xl border border-slate-200 transition-colors"
        >
          ← Back to classes
        </button>
      </div>

      <main className="flex-1 max-w-2xl mx-auto w-full px-5 py-6 flex flex-col gap-5">

        {/* Score hero */}
        <div
          className="rounded-3xl p-8 text-center text-white shadow-xl relative overflow-hidden"
          style={{ background: passed
            ? 'linear-gradient(135deg,#10b981,#06b6d4)'
            : 'linear-gradient(135deg,#f59e0b,#f97316)' }}
        >
          <div className="absolute inset-0 pointer-events-none select-none">
            {passed && ['⭐','✨','🎉','💫','🌟','⭐'].map((e, i) => (
              <span key={i} style={{
                position:'absolute',
                fontSize: '1.5rem',
                opacity: 0.3,
                top: `${10 + i * 13}%`,
                left: i % 2 === 0 ? `${5 + i * 3}%` : undefined,
                right: i % 2 !== 0 ? `${8 + i * 2}%` : undefined,
              }}>{e}</span>
            ))}
          </div>

          <div className="text-7xl mb-3">{passed ? '🎉' : '💪'}</div>
          <h1 className="text-4xl font-extrabold mb-1">{passed ? 'Amazing!' : 'Keep going!'}</h1>
          <p className="text-white/80 text-lg font-medium mb-5">
            {passed ? "You're a star learner!" : `Get ${passScore} right to pass`}
          </p>

          {/* Stars */}
          <div className="flex justify-center gap-3 mb-5">
            {[1,2,3].map(i => (
              <span key={i} className={`text-4xl transition-all ${i <= stars ? 'opacity-100' : 'opacity-25'}`}>
                ⭐
              </span>
            ))}
          </div>

          {/* Score pill */}
          <div className="inline-flex items-baseline gap-2 bg-white/20 rounded-2xl px-8 py-3">
            <span className="text-6xl font-extrabold">{score}</span>
            <span className="text-2xl font-bold opacity-70">/ {total}</span>
          </div>
        </div>

        {/* Answer breakdown */}
        {breakdown && (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-50">
              <h2 className="font-extrabold text-slate-900 text-lg">Answer Review</h2>
            </div>
            <div className="divide-y divide-slate-50">
              {breakdown.map((item, i) => (
                <div key={item.questionId} className="px-6 py-4 flex items-start gap-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-sm mt-0.5 ${
                    item.correct ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                  }`}>
                    {item.correct ? '✓' : '✗'}
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-slate-700 text-sm">Question {i + 1}</p>
                    {!item.correct && item.explanation && (
                      <p className="text-sm text-slate-600 mt-1 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2 leading-snug">
                        💡 {item.explanation}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA buttons */}
        <div className="flex flex-col gap-3">
          {passed && nextLessonId ? (
            <button
              onClick={() => navigate(`/lesson/${nextLessonId}/play`)}
              className="w-full py-4 rounded-2xl text-lg font-extrabold text-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
            >
              Next Lesson 🚀
            </button>
          ) : passed ? (
            <button
              onClick={() => navigate('/classes')}
              className="w-full py-4 rounded-2xl text-lg font-extrabold text-white shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all"
              style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
            >
              Back to Classes 🌟
            </button>
          ) : (
            <>
              <button
                onClick={() => navigate(`/lesson/${lessonId}/quiz`)}
                className="w-full py-4 rounded-2xl text-lg font-extrabold text-white shadow-lg hover:-translate-y-0.5 transition-all"
                style={{ background: 'linear-gradient(135deg,#f59e0b,#f97316)' }}
              >
                Try Again 💪
              </button>
              <button
                onClick={() => navigate('/classes')}
                className="w-full py-4 rounded-2xl text-lg font-extrabold text-slate-600 bg-white border-2 border-slate-200 hover:border-slate-300 transition-all"
              >
                Back to Classes
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
