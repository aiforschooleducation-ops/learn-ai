import { useAuth } from '../../store/AuthContext.jsx';
import AdminLayout from './AdminLayout.jsx';

const stats = [
  { label: 'Total Students', icon: '👥', value: '—', sub: 'Enrolled' },
  { label: 'Lessons Available', icon: '📚', value: '3', sub: 'CBSE Grade 1' },
  { label: 'Quiz Pass Rate', icon: '✅', value: '—', sub: 'Target: 60%' },
];

const quickLinks = [
  { to: '/admin/upload',   icon: '📤', title: 'Upload Students',  desc: 'Bulk import via CSV' },
  { to: '/admin/students', icon: '👥', title: 'Manage Students',  desc: 'View & search roster' },
  { to: '/admin/progress', icon: '📊', title: 'View Progress',    desc: 'Track class performance' },
];

export default function AdminDashboardScreen() {
  const { user } = useAuth();

  return (
    <AdminLayout>
      <div className="px-8 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Good day, {user?.displayName || 'Admin'} 👋
          </h1>
          <p className="text-slate-500 mt-1">Here's what's happening in your LearnAI program.</p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl border border-slate-100 shadow-sm px-6 py-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{s.icon}</span>
                <span className="text-xs font-semibold text-slate-400 bg-slate-50 px-2 py-1 rounded-full">{s.sub}</span>
              </div>
              <p className="text-3xl font-extrabold text-slate-900">{s.value}</p>
              <p className="text-sm text-slate-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Quick actions */}
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickLinks.map(l => (
            <a key={l.to} href={l.to} className="group bg-white border border-slate-100 rounded-2xl p-6 hover:border-brand-300 hover:shadow-md transition-all duration-200 block">
              <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:bg-brand-100 transition-colors">
                {l.icon}
              </div>
              <p className="font-semibold text-slate-900">{l.title}</p>
              <p className="text-sm text-slate-400 mt-1">{l.desc}</p>
            </a>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
