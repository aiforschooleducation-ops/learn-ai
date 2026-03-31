import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminApi } from '../../api/admin.api.js';
import AdminLayout from './AdminLayout.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';

export default function AdminProgressScreen() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    adminApi.getSchools().then(schools => {
      if (schools?.[0]) return adminApi.getClasses(schools[0].id);
    }).then(cls => {
      setClasses(cls || []);
      if (cls?.[0]) setSelectedClass(String(cls[0].id));
    });
  }, []);

  useEffect(() => {
    if (!selectedClass) return;
    setLoading(true);
    adminApi.getClassProgress(selectedClass)
      .then(setProgress)
      .finally(() => setLoading(false));
  }, [selectedClass]);

  return (
    <AdminLayout>
      <div className="px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Student Progress</h1>
            <p className="text-slate-500 mt-1">Track how each student is progressing through the curriculum.</p>
          </div>
          <select
            value={selectedClass}
            onChange={e => setSelectedClass(e.target.value)}
            className="px-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            {classes.map(cls => <option key={cls.id} value={cls.id}>{cls.name}</option>)}
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {loading ? <LoadingSpinner /> : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Student</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Lessons Done</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Quizzes Passed</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Last Active</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {progress.map(s => (
                  <tr key={s.student_id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs">
                          {(s.display_name || '?')[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{s.display_name}</p>
                          <p className="text-xs text-slate-400">{s.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-900">{s.lessons_completed}</span>
                      <span className="text-slate-400"> / 3</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-semibold text-slate-900">{s.quizzes_passed}</span>
                      <span className="text-slate-400"> / 3</span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {s.last_login_at ? new Date(s.last_login_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Never'}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/admin/progress/${s.student_id}`)}
                        className="text-brand-600 hover:text-brand-800 text-sm font-semibold hover:underline"
                      >
                        Details →
                      </button>
                    </td>
                  </tr>
                ))}
                {progress.length === 0 && (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">No progress data yet.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
