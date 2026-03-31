import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { adminApi } from '../../api/admin.api.js';
import AdminLayout from './AdminLayout.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';
import ProgressBar from '../../components/ProgressBar.jsx';

const statusBadge = {
  completed:   'bg-green-100 text-green-700',
  in_progress: 'bg-amber-100 text-amber-700',
  not_started: 'bg-slate-100 text-slate-500',
};

export default function AdminStudentDetailScreen() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStudentProgress(studentId).then(setData).finally(() => setLoading(false));
  }, [studentId]);

  if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;
  if (!data) return <AdminLayout><p className="p-8 text-slate-500">Student not found.</p></AdminLayout>;

  return (
    <AdminLayout>
      <div className="px-8 py-8 max-w-3xl">
        <button onClick={() => navigate('/admin/progress')} className="text-sm text-slate-500 hover:text-slate-900 mb-6 inline-flex items-center gap-1">
          ← Back to Progress
        </button>

        {/* Student header */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-5 flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-full bg-brand-100 text-brand-700 font-extrabold text-xl flex items-center justify-center">
            {(data.student.displayName || 'S')[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{data.student.displayName}</h1>
            <code className="text-sm text-slate-400">{data.student.username}</code>
          </div>
        </div>

        {/* Lesson progress */}
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">Lesson Progress</h2>
        <div className="space-y-3">
          {data.lessons.map(l => (
            <div key={l.lessonId} className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-5">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="font-semibold text-slate-900">{l.title}</p>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize flex-shrink-0 ${statusBadge[l.status] || statusBadge.not_started}`}>
                  {l.status.replace('_', ' ')}
                </span>
              </div>
              <ProgressBar current={l.screensCompleted} total={l.totalScreens} label={`${l.screensCompleted} / ${l.totalScreens} screens`} />
              <div className="flex items-center gap-6 mt-3 text-sm text-slate-500">
                <span>Quiz: {l.quizPassed === true ? '✅ Passed' : l.quizAttempts > 0 ? '❌ Not passed' : '—'}</span>
                {l.quizBestScore !== null && <span>Best score: <strong>{l.quizBestScore}/5</strong></span>}
                <span>{l.quizAttempts} attempt{l.quizAttempts !== 1 ? 's' : ''}</span>
              </div>
            </div>
          ))}
          {data.lessons.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 px-6 py-10 text-center text-slate-400">
              No lesson activity yet.
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
