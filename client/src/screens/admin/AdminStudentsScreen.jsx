import { useState, useEffect } from 'react';
import { adminApi } from '../../api/admin.api.js';
import AdminLayout from './AdminLayout.jsx';
import LoadingSpinner from '../../components/LoadingSpinner.jsx';

export default function AdminStudentsScreen() {
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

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
    adminApi.getStudents(selectedClass)
      .then(data => setStudents(data.students || []))
      .finally(() => setLoading(false));
  }, [selectedClass]);

  return (
    <AdminLayout>
      <div className="px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Students</h1>
            <p className="text-slate-500 mt-1">All enrolled students across your school.</p>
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
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Name</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Username</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Last Active</th>
                  <th className="text-left px-6 py-3.5 font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {students.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 font-bold flex items-center justify-center text-xs">
                          {(s.display_name || s.username)[0].toUpperCase()}
                        </div>
                        <span className="font-medium text-slate-900">{s.display_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <code className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{s.username}</code>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {s.last_login_at ? new Date(s.last_login_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Never'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${s.last_login_at ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                        {s.last_login_at ? 'Active' : 'Not started'}
                      </span>
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr><td colSpan={4} className="px-6 py-12 text-center text-slate-400">No students in this class yet.</td></tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
